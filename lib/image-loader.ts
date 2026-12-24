/** Points next/image at the WebP sizes made by scripts/images.mjs. The widths match next.config.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return src.startsWith('/products/') ? src.replace(/\.jpg$/, `-${width}.webp`) : src;
}
