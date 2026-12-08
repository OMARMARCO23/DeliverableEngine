import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Initialisation Supabase Backend
const supabaseUrl = process.env.VITE_SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

// 1. Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 2. Vérification de périmètre (Garde-fou anti BTP / Fournitures)
app.post("/api/check-perimeter", (req, res) => {
  const { rfp_text } = req.body || {};
  const text = String(rfp_text || "").toLowerCase();

  const btpKeywords = [
    "travaux btp", "gros oeuvre", "gros œuvre", "terrassement", "maçonnerie",
    "échafaudage", "charpente", "couverture", "menuiserie", "enrobé",
    "voirie et réseaux", "vrd", "démolition", "ravalement de façade",
    "chantier de construction", "travaux de réfection de toiture"
  ];

  const fournituresKeywords = [
    "fournitures scolaires", "fournitures de bureau", "achat de denrées",
    "livraison de matériel", "achat d'équipements", "quincaillerie",
    "consommables médicaux", "pièces détachées", "achat de véhicules"
  ];

  const servicesOpsKeywords = [
    "gardiennage", "nettoyage des locaux", "surveillance humaine",
    "propreté des bâtiments", "agents de sécurité physique",
    "collecte des déchets", "dératisation", "désinfection",
    "espaces verts", "tonte de pelouse", "déneigement"
  ];

  const enquetesKeywords = [
    "sondage d'opinion", "panel de consommateurs", "panels de consommateurs",
    "sondage téléphonique", "questionnaires en porte-à-porte"
  ];

  let foundCategory: string | null = null;

  if (btpKeywords.some((kw) => text.includes(kw))) foundCategory = "Travaux BTP & Gros œuvre";
  else if (fournituresKeywords.some((kw) => text.includes(kw))) foundCategory = "Fournitures & Matériel physique";
  else if (servicesOpsKeywords.some((kw) => text.includes(kw))) foundCategory = "Services opérationnels (nettoyage, gardiennage...)";
  else if (enquetesKeywords.some((kw) => text.includes(kw))) foundCategory = "Enquêtes, sondages d'opinion & panels";

  if (foundCategory) {
    return res.json({
      status: "HORS_PERIMETRE",
      raison: `Ce dossier relève de la catégorie "${foundCategory}", qui ne fait pas partie des prestations intellectuelles et du conseil pris en charge par le moteur.`
    });
  }

  return res.json({ status: "OK" });
});

// 3. Préparation de la commande avant paiement (Appelé par la Page 5)
app.post("/api/create-dossier-checkout", async (req, res) => {
  try {
    const payload = req.body || {};
    const clientEmail = (payload.email || payload.client_email || "").trim().toLowerCase();

    if (!clientEmail || !clientEmail.includes("@")) {
      return res.status(400).json({ success: false, error: "Email professionnel invalide." });
    }

    const dceText = String(payload.cahier_des_charges || payload.dce_text || "").trim();
    if (dceText.length < 150) {
      return res.status(400).json({ success: false, error: "Cahier des charges trop court (min. 150 caractères)." });
    }

    // Structure du Profil Candidat
    const profilCandidat = {
      nom_cabinet: payload.nom_cabinet || "Cabinet Soumissionnaire",
      type_procedure: payload.type_procedure || "MAPA",
      positionnement_metier: payload.positionnement || "",
      objectif_strategique: payload.objectif_strategique || "Gagner le deal",
      mentions_admin: payload.mentions_admin || "",
      grille_tjm_client: {
        directeur_associe: Number(payload.tjm_directeur) || null,
        senior_manager: Number(payload.tjm_senior) || null,
        consultant_metier: Number(payload.tjm_consultant) || null,
        expert_data_ia: Number(payload.tjm_data_ia) || null,
        expert_cyber_rssi: Number(payload.tjm_cyber) || null,
        conduite_changement: Number(payload.tjm_change) || null
      },
      equipe_intervenants: Array.isArray(payload.profils_equipe) ? payload.profils_equipe : [],
      references: Array.isArray(payload.references_clients) ? payload.references_clients : [],
      consentement_retractation_14j: true
    };

    // Insertion dans Supabase avec statut 'EN_ATTENTE_PAIEMENT'
    const { data: dossier, error: dbError } = await supabase
      .from("dossiers")
      .insert({
        client_email: clientEmail,
        statut: "EN_ATTENTE_PAIEMENT",
        profil_candidat: profilCandidat,
        dce_raw: {
          rc: dceText,
          cctp: dceText,
          ccap: dceText,
          juridiction: payload.juridiction || "FR"
        }
      })
      .select("id")
      .single();

    if (dbError || !dossier) {
      console.error("[Server API] Supabase Insert Error:", dbError);
      return res.status(500).json({ success: false, error: "Impossible d'initialiser le dossier en base." });
    }

    console.log(`[Server API] Dossier créé avec succès: ${dossier.id} (Attente de paiement Paddle)`);

    return res.json({
      success: true,
      dossier_id: dossier.id,
      client_email: clientEmail,
      price_id: process.env.VITE_PADDLE_PRICE_ID
    });
  } catch (err) {
    console.error("[Server API] Create Dossier Error:", err);
    return res.status(500).json({ success: false, error: String(err) });
  }
});

// 4. Webhook Réception Paddle (Appelé automatiquement quand le client paie 29€)
app.post("/api/paddle/webhook", async (req, res) => {
  try {
    const body = req.body || {};
    const eventType = body.event_type || "";

    console.log(`[Paddle Webhook] Événement reçu: ${eventType}`);

    // On traite la transaction complétée
    if (eventType === "transaction.completed" || eventType === "transaction.paid") {
      const data = body.data || {};
      const customData = data.custom_data || {};
      const dossierId = customData.dossier_id;
      const transactionId = data.id || `TXN-${Date.now()}`;

      if (!dossierId) {
        console.warn("[Paddle Webhook] Aucun dossier_id trouvé dans custom_data.");
        return res.json({ received: true, warning: "no_dossier_id" });
      }

      console.log(`[Paddle Webhook] Paiement 29€ validé pour dossier_id: ${dossierId}`);

      // 1. Déverrouille atomiquement le dossier dans Supabase
      const { data: updatedDossier, error: updateError } = await supabase
        .from("dossiers")
        .update({
          statut: "EN_COURS",
          transaction_id: transactionId,
          paid_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq("id", dossierId)
        .eq("statut", "EN_ATTENTE_PAIEMENT")
        .select("id, client_email, profil_candidat, dce_raw")
        .single();

      if (updateError || !updatedDossier) {
        console.warn("[Paddle Webhook] Dossier déjà traité ou introuvable:", updateError);
        return res.json({ received: true, note: "already_processed" });
      }

      // 2. Déclenche le workflow n8n
      const n8nWebhookUrl = process.env.N8N_PADDLE_PAID_WEBHOOK_URL;
      if (n8nWebhookUrl) {
        console.log(`[Paddle Webhook] Déclenchement n8n pour dossier ${dossierId}...`);
        fetch(n8nWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            dossier_id: updatedDossier.id,
            transaction_id: transactionId,
            client_email: updatedDossier.client_email,
            profil_candidat: updatedDossier.profil_candidat,
            dce_raw: updatedDossier.dce_raw
          })
        }).catch((err) => console.error("[Paddle Webhook] Erreur appel n8n:", err));
      }
    }

    return res.json({ received: true });
  } catch (err) {
    console.error("[Paddle Webhook] Error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

// Middleware Vite pour le Dev / Prod
async function initVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveur prêt sur http://0.0.0.0:${PORT}`);
  });
}

initVite();
