import type { ImageMetadata } from 'astro';

const imageModules = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default'
}) as Record<string, ImageMetadata>;

export function image(name: string): ImageMetadata {
  const asset = imageModules[`../assets/images/${name}`];

  if (!asset) {
    throw new Error(`Missing image asset: ${name}`);
  }

  return asset;
}
