interface VideoWithWatermarkProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
}

export function VideoWithWatermark({
  src,
  className = '',
  autoPlay = false,
  loop = false,
  muted = false,
  playsInline = false
}: VideoWithWatermarkProps) {
  return (
    <div className="relative">
      <video
        src={src}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        className={className}
      />
      <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 bg-white/90 backdrop-blur-sm p-1.5 md:p-2 rounded-lg shadow-lg pointer-events-none">
        <img
          src="/logo.png"
          alt="Ferreira Pré-Moldados"
          className="h-6 md:h-8 w-auto opacity-90"
        />
      </div>
    </div>
  );
}
