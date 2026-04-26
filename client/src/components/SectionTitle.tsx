interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle = ({ title, subtitle }: SectionTitleProps) => (
  <div className="mb-8 max-w-2xl">
    <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
    {subtitle && <p className="mt-3 text-white/75">{subtitle}</p>}
  </div>
);
