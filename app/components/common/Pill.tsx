import React from 'react';

type Props = {
  text?: string;
  showDot?: boolean;
  dotColor?: string; // accepts any CSS color (hex, rgb(a), or CSS var)
  background?: string;
  blur?: boolean;
  isWhite?: boolean;
  className?: string;
};

export default function Pill({
  text = 'Request a Demo',
  showDot = true,
  dotColor = 'var(--color-brand-700)',
  background,
  blur = false,
  isWhite = false,
  className = '',
}: Props) {
  const style: React.CSSProperties = {};
  if (background) {
    style.background = background;
  }
  if (blur) {
    (style as any).backdropFilter = 'blur(13.5px)';
    (style as any).WebkitBackdropFilter = 'blur(13.5px)';
  }
  // If the background is explicitly `transparent` and this is the
  // "NDA Workflows" pill, add the requested drop shadow.
  if (background === 'transparent') {
    style.boxShadow = '0 0 12px 0 rgba(29, 104, 102, 0.12)';
  }

  return (
    <div
      className={
        'bg-[color:var(--color-brand-800-12)] border-[1px] border-solid border-white inline-flex justify-center items-center gap-[12px] rounded-full px-[16px] py-[8px] ' +
        className +
        ' w-auto'
      }
      style={Object.keys(style).length ? style : undefined}
    >
      {showDot ? (
        <span
          style={{ background: dotColor }}
          className="w-[9px] h-[9px] rounded-full inline-block"
        />
      ) : null}

      <span className={`inter-medium-16 ${isWhite ? 'text-white' : ''}`}>{text}</span>
    </div>
  );
}
