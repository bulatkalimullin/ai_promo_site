import { ReactNode } from "react";

type SectionContainerProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function SectionContainer({
  id,
  className = "",
  children
}: SectionContainerProps) {
  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}
