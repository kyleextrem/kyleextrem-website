type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionHeading({ children, className = "" }: SectionHeadingProps) {
  return (
    <h2
      className={`font-heading text-[20px] font-normal leading-snug border-b border-subtle pb-3 mt-16 mb-5 ${className}`}
    >
      {children}
    </h2>
  );
}
