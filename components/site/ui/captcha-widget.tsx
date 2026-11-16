'use client';

import { useEffect, useRef } from 'react';

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<void> | null = null;

function loadScript() {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error('Turnstile indisponible'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/**
 * CAPTCHA discret (Cloudflare Turnstile), affiché seulement si
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY est défini. Transmet le jeton via onToken.
 */
export function CaptchaWidget({ onToken }: { onToken: (token: string) => void }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const ref = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);

  useEffect(() => {
    callback.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!siteKey || !ref.current) return;
    const el = ref.current;
    let id: string | null = null;
    let cancelled = false;
    loadScript()
      .then(() => {
        const turnstile = (window as unknown as { turnstile?: Turnstile }).turnstile;
        if (cancelled || !turnstile) return;
        id = turnstile.render(el, {
          sitekey: siteKey,
          language: 'fr',
          callback: (token: string) => callback.current(token),
          'expired-callback': () => callback.current(''),
          'error-callback': () => callback.current(''),
        });
      })
      .catch(() => callback.current(''));
    return () => {
      cancelled = true;
      const turnstile = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (id && turnstile) turnstile.remove(id);
    };
  }, [siteKey]);

  if (!siteKey) return null;
  return <div ref={ref} className="min-h-[65px]" />;
}
