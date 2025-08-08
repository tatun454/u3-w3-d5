import React from "react";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

const Section: React.FC<SectionProps> = ({ title, children, ariaLabel }) => {
  return (
    <section aria-label={ariaLabel || title} className="mb-5">
      <h3 className="mb-3">{title}</h3>
      {children}
    </section>
  );
};

export default Section;
