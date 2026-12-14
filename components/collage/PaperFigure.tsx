import { VIZ_LABEL } from "./label";

const WIDTHS = [640, 960, 1280] as const;

export function PaperFigure({
  name,
  alt,
  sizes = "(max-width: 800px) 92vw, 46vw",
  priority = false,
  note,
  sticker,
}: {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  note?: string;
  sticker?: string;
}) {
  const src = (width: number) => `/art/${name}-${width}.webp`;

  return (
    <figure className="figure">
      <div className="figure-sheet drift">
        {/* Static export does not resize images, so the srcset is pre-built. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- prebuilt srcset */}
        <img
          src={src(960)}
          srcSet={WIDTHS.map((width) => `${src(width)} ${width}w`).join(", ")}
          sizes={sizes}
          alt={alt}
          width={1280}
          height={720}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
        {sticker ? <span className="sticker">{sticker}</span> : null}
      </div>
      <figcaption>
        <span className="viz-label">{VIZ_LABEL}</span>
        {note ? <span className="viz-note">{note}</span> : null}
      </figcaption>
    </figure>
  );
}
