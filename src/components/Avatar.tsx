import type { CSSProperties } from 'react';
import './Avatar.css';

export type AvatarSize = 16 | 18 | 20 | 28 | 30 | 40 | 44;

type AvatarProps = {
  src: string;
  size?: AvatarSize;
  alt?: string;
  className?: string;
  style?: CSSProperties;
};

export function Avatar({ src, size = 28, alt = '', className, style }: AvatarProps) {
  return (
    <img
      className={['avatar', className].filter(Boolean).join(' ')}
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size, ...style }}
    />
  );
}
