import { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
}

export function ImageWithFallback({ src, fallback, alt, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  return (
    <img
      src={error && fallback ? fallback : src}
      alt={alt}
      onError={() => setError(true)}
      {...props}
    />
  );
}
