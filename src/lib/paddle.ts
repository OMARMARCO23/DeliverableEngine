import { initializePaddle, Paddle } from '@paddle/paddle-js';

let paddlePromise: Promise<Paddle | undefined> | null = null;
let paddleInstance: Paddle | undefined;

export function getPaddle(): Promise<Paddle | undefined> {
  if (paddleInstance) {
    return Promise.resolve(paddleInstance);
  }

  if (!paddlePromise) {
    const token = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_PADDLE_CLIENT_TOKEN;
    if (!token) {
      return Promise.resolve(undefined);
    }

    paddlePromise = initializePaddle({
      environment: token.startsWith('test_') ? 'sandbox' : 'production',
      token
    })
      .then((paddle) => {
        paddleInstance = paddle;
        return paddle;
      })
      .catch((err) => {
        console.error('Erreur initialisation Paddle:', err);
        paddlePromise = null;
        return undefined;
      });
  }

  return paddlePromise;
}
