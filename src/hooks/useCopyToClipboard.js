import { useCallback, useEffect, useRef, useState } from 'react';

const RESET_DELAY = 2200;

function fallbackCopy(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Copies text to the clipboard and exposes a short-lived "copied" state.
 * Falls back to execCommand when the async Clipboard API is not available.
 */
export default function useCopyToClipboard() {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text) => {
    window.clearTimeout(timer.current);

    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = fallbackCopy(text);
      }
    } else {
      ok = fallbackCopy(text);
    }

    setStatus(ok ? 'copied' : 'failed');
    timer.current = window.setTimeout(() => setStatus('idle'), RESET_DELAY);
  }, []);

  return { status, copy };
}
