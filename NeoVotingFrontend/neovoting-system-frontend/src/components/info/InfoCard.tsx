type InfoCardProps = {
  title?: string;
  subtitle?: string;
  paragraphs: string[];
};

export const InfoCard = ({ title, subtitle, paragraphs }: InfoCardProps) => {
  return (
    <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
      {(title || subtitle) && (
        <div className="mb-4 sm:mb-5">
          {title && (
            <h2 className="text-xl font-bold text-red-600 sm:text-2xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-1 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="space-y-4 text-sm leading-relaxed text-stone-700 sm:text-base">
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
    </section>
  );
};
