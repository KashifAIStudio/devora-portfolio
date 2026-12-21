import { Check, Copy, X } from 'lucide-react';
import useCopyToClipboard from '../hooks/useCopyToClipboard';

/**
 * Button that copies the email address and confirms the result.
 */
export default function CopyEmailButton({ email }) {
  const { status, copy } = useCopyToClipboard();

  const label = status === 'copied' ? 'Copied!' : status === 'failed' ? 'Copy failed' : 'Copy email';

  return (
    <>
      <button
        type="button"
        className={`copy-btn ${status === 'copied' ? 'is-copied' : ''}`.trim()}
        onClick={() => copy(email)}
      >
        {status === 'copied' ? (
          <Check size={15} strokeWidth={2} aria-hidden="true" />
        ) : status === 'failed' ? (
          <X size={15} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy size={15} strokeWidth={1.9} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>

      <span className="sr-only" role="status" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to the clipboard.'
          : status === 'failed'
            ? 'Could not copy the address. Please select it and copy it by hand.'
            : ''}
      </span>
    </>
  );
}
