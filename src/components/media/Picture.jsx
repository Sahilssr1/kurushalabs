/**
 * Responsive AVIF + WebP image for the `{ avif, webp, src, w, h }` shape built
 * by `picture()` in content/media.js. Extra props go to the <img>.
 */
export default function Picture({ image, sizes, alt = '', className, loading = 'lazy', ...imgProps }) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <img
        className={className}
        src={image.src}
        srcSet={image.webp}
        sizes={sizes}
        width={image.w}
        height={image.h}
        alt={alt}
        loading={loading}
        decoding="async"
        {...imgProps}
      />
    </picture>
  )
}
