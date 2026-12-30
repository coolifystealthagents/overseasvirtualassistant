import covers from './post-covers.json';

const coverMap: Record<string, { id: string; title: string }> = covers;

export function PostCover({ slug, hero = false, priority = hero, className, fallback }: {
  slug: string;
  hero?: boolean;
  priority?: boolean;
  className?: string;
  fallback?: { src: string; alt: string };
}) {
  const cover = coverMap[slug];
  if (!cover) {
    if (!fallback) return null;
    return (
      <img
        src={fallback.src}
        alt={fallback.alt}
        className={className}
        width={1200}
        height={630}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        style={{
          display: 'block',
          width: '100%',
          margin: className ? undefined : '0 auto 1rem',
          borderRadius: className ? undefined : 8,
          maxHeight: className ? undefined : 660,
          maxWidth: '100%',
          height: 'auto',
          aspectRatio: '1200 / 630',
          objectFit: className ? undefined : 'cover',
          objectPosition: 'center',
        }}
      />
    );
  }

  const path = `/post-covers-v1/${cover.id}`;
  return (
    <img
      src={`${path}.webp`}
      srcSet={`${path}-480.webp 480w, ${path}-768.webp 768w, ${path}.webp 1200w`}
      sizes={hero ? '(max-width: 800px) calc(100vw - 40px), 1000px' : '(max-width: 800px) calc(100vw - 80px), (max-width: 1240px) calc(50vw - 80px), 520px'}
      alt={cover.title}
      className={className}
      width={1200}
      height={630}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      style={{
        display: 'block',
        width: '100%',
        margin: className ? undefined : '0 auto 1rem',
        borderRadius: className ? undefined : 8,
        maxHeight: className ? undefined : 660,
        maxWidth: '100%',
        height: 'auto',
        aspectRatio: '1200 / 630',
        objectFit: 'contain',
        objectPosition: 'center',
      }}
    />
  );
}
