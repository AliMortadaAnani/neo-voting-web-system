type MainPageHeaderProps = {
  title: string;
  subtitle?: string;
};

export const MainPageHeader = ({ title, subtitle }: MainPageHeaderProps) => {
  return (
    <header className="mx-auto mb-6 max-w-2xl text-center sm:mb-8 lg:mb-10">
      <h1 className="text-2xl font-bold tracking-tight text-red-600 sm:text-3xl lg:text-3xl">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-1.5 text-xs font-semibold tracking-wider text-emerald-700 uppercase sm:text-sm">
          {subtitle}
        </p>
      )}
    </header>
  );
};
