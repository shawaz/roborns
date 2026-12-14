import Image from "next/image";

export function Figure({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="figure">
      <div className="figure-frame">
        <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 640px" />
      </div>
      <figcaption>Illustrative reference. Not a Roborns facility or a product in production.</figcaption>
    </figure>
  );
}
