import { getImage } from 'astro:assets';

export const getOptimizedImageProps = async (
  image: ImageMetadata
): Promise<React.ImgHTMLAttributes<HTMLImageElement>> => {
  const { attributes, src } = await getImage({
    src: image,
    format: 'webp',
    quality: 'max',
  });

  const { fetchpriority, ...restAttributes } = attributes;

  return {
    src,
    fetchPriority: fetchpriority,
    ...restAttributes,
  };
};
