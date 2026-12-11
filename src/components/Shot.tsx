import shots from '@/content/shots.json';
import { asset } from '@/config/site';

export type ShotId = keyof typeof shots;
type Frame = 'window' | 'panel' | 'phone' | 'none';

const srcSet = (id: ShotId, ext: 'avif' | 'webp') =>
  shots[id].widths.map((w) => `${asset(`/shots/${id}-${w}.${ext}`)} ${w}w`).join(', ');

/**
 * The one way a product screenshot appears on this site: real capture, fixed aspect ratio
 * (never stretched), optional tighter crop on phones, consistent frame.
 */
export function Shot({
  id,
  mobile,
  alt,
  frame = 'window',
  priority = false,
  sizes = '(max-width: 900px) 94vw, 720px',
  label,
  className = '',
}: {
  id: ShotId;
  mobile?: ShotId;
  alt: string;
  frame?: Frame;
  priority?: boolean;
  sizes?: string;
  label?: string;
  className?: string;
}) {
  const shot = shots[id];
  // A phone crop named `<id>-mobile` is used automatically when it exists.
  const phone = mobile ?? (`${id}-mobile` in shots ? (`${id}-mobile` as ShotId) : undefined);
  const small = phone ? shots[phone] : null;
  return (
    <figure className={`shot shot-${frame} ${className}`}>
      <div className="shot-frame">
        {frame === 'window' && (
          <div className="shot-bar" aria-hidden="true">
            <i /><i /><i />
            <span>{label ?? 'SMB Ops Suite'}</span>
          </div>
        )}
        <picture>
          {small && phone && (
            <>
              <source media="(max-width: 640px)" type="image/avif" srcSet={srcSet(phone, 'avif')} sizes="94vw" width={small.width} height={small.height} />
              <source media="(max-width: 640px)" type="image/webp" srcSet={srcSet(phone, 'webp')} sizes="94vw" width={small.width} height={small.height} />
            </>
          )}
          <source type="image/avif" srcSet={srcSet(id, 'avif')} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet(id, 'webp')} sizes={sizes} />
          <img
            src={asset(`/shots/${id}-${shot.widths.at(-1)}.webp`)}
            alt={alt}
            width={shot.width}
            height={shot.height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
          />
        </picture>
      </div>
    </figure>
  );
}
