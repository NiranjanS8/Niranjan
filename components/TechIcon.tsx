/* eslint-disable @next/next/no-img-element */
export default function TechIcon({ src, size = 18 }: { src: string; size?: number }) {
  const hasThemeVariants = src.startsWith("/icons/tech-stack/");
  return (
    <span className="tech-icon inline-block shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={hasThemeVariants ? "tech-icon-light h-full w-full object-contain" : "h-full w-full object-contain"}
      />
      {hasThemeVariants && (
        <img
          src={src.replace(/\.svg$/, "-dark.svg")}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className="tech-icon-dark h-full w-full object-contain"
        />
      )}
    </span>
  );
}
