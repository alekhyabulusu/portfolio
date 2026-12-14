'use client';
import { useEffect, useRef, useState, ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

export default function FadeIn({ children, className = '', style, id }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Kept in state (not set directly on the DOM) so a re-render that changes
  // className doesn't wipe the class and hide the element again.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={`fade-in${className ? ' ' + className : ''}${visible ? ' visible' : ''}`}
      style={style}
    >
      {children}
    </div>
  );
}
