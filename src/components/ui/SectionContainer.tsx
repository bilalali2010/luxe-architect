import React from 'react';

interface SectionContainerProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  hasBorderTop?: boolean;
  padded?: boolean;
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
  id,
  children,
  className = '',
  containerClassName = '',
  hasBorderTop = true,
  padded = true,
}) => {
  return (
    <section
      id={id}
      className={`relative w-full bg-black ${hasBorderTop ? 'border-t border-white/10' : ''} ${
        padded ? 'py-20 md:py-28 lg:py-36' : ''
      } ${className}`}
    >
      <div className={`w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};
