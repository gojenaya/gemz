import type { ReactNode } from 'react';
import './TopNav.css';

type TopNavProps = {
  title?: string;
  showTitle?: boolean;
  left?: ReactNode;
  right?: ReactNode;
};

export function TopNav({ title, showTitle = true, left, right }: TopNavProps) {
  return (
    <div className="top-nav">
      <div className="top-nav__slot">{left}</div>
      {showTitle && title ? <h1 className="top-nav__title text-headline">{title}</h1> : null}
      <div className="top-nav__slot">{right}</div>
    </div>
  );
}
