interface ImageWithWatermarkProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithWatermark({ src, alt, className = '', loading = 'lazy' }: ImageWithWatermarkProps) {
  return (
    <div className="relative">
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={className}
      />
      <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 bg-white/90 backdrop-blur-sm p-1.5 md:p-2 rounded-lg shadow-lg">
        <img
          src="/logo.png"
          alt="Ferreira Pré-Moldados"
          className="h-6 md:h-8 w-auto opacity-90"
        />
      </div>
    </div>
  );
}
