import type { ImageTransform } from 'astro';
import { getImage } from 'astro:assets';

export const getOptimizedImageProps = async (
  image: ImageMetadata,
  options?: Omit<ImageTransform, 'src'>
): Promise<React.ImgHTMLAttributes<HTMLImageElement>> => {
  const { attributes, src } = await getImage({
    src: image,
    format: 'webp',
    quality: 'max',
    ...options,
  });

  const { fetchpriority, ...restAttributes } = attributes;

  return {
    src,
    fetchPriority: fetchpriority,
    ...restAttributes,
  };
};
