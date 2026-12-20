import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

export default function ScreenPreview({ src, alt, width, height, className = '' }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  return (
    <figure className={`raw-shot screen-preview ${className}`}>
      <button
        type="button"
        className="screen-open"
        aria-label={`Enlarge ${alt}`}
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        <Maximize2 size={16} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="preview-bar">
          <span>{alt}</span>
          <button type="button" onClick={() => dialog.current.close()}>
            Close <X size={16} aria-hidden="true" />
          </button>
        </div>
        {open && (
          <div className="preview-scroll" tabIndex={0}>
            <img src={src} alt={alt} />
          </div>
        )}
      </dialog>
    </figure>
  );
}
