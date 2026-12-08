import { asset } from './rich';

export type PortfolioSection = 'experience' | 'projects';

const images = import.meta.glob<ImageMetadata>('../assets/{experience,projects}/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

export function portfolioImage(section: PortfolioSection, file: string): ImageMetadata {
  const image = images[`../assets/${section}/${file}`];
  if (!image) throw new Error(`Missing portfolio image: src/assets/${section}/${file}`);
  return image;
}

export function detailPath(section: PortfolioSection, slug: string): string {
  return asset(`${section}/${slug}/`);
}
