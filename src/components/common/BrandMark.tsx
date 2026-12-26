import logoImg from '../../assets/images/sharpbrain-logo.webp';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showTagline?: boolean;
  transparent?: boolean;
}

/**
 * Official SharpBrain IQ — IQ Booster Program logo mark.
 */
export function BrandLogo({ variant = 'dark', size = 'md', transparent = false }: BrandLogoProps) {
  const imgClass =
    size === 'sm' ? 'h-9 w-auto object-contain' : 'h-11 w-auto object-contain';

  if (variant === 'light' && transparent) {
    return (
      <span className="inline-flex items-center select-none">
        <img
          src={logoImg}
          width={360}
          height={167}
          decoding="async"
          alt="SharpBrain IQ — IQ Booster Program"
          className={`${
            size === 'sm' ? 'h-9' : 'h-12'
          } w-auto object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.28)]`}
        />
      </span>
    );
  }

  if (variant === 'light') {
    return (
      <span className="inline-flex items-center rounded-xl bg- px-3 py-1.5 shadow-2xs select-none">
        <img
          src={logoImg}
          width={360}
          height={167}
          decoding="async"
          alt="SharpBrain IQ — IQ Booster Program"
          className={size === 'sm' ? 'h-8 w-auto object-contain' : 'h-30 w-auto object-contain'}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src={logoImg}
        width={360}
        height={167}
        fetchPriority="high"
        decoding="async"
        alt="SharpBrain IQ — IQ Booster Program"
        className={imgClass}
      />
    </span>
  );
}
