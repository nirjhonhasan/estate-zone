// Title at the top of each dashboard page
export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        {eyebrow && (
          <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        )}
        <h1 className="text-3xl font-light">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
