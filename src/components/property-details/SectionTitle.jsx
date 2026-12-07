// Small gold label + heading used by every block on the details page
export default function SectionTitle({ label, children }) {
  return (
    <div className="mb-5">
      <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-6 bg-primary" />
        {label}
      </p>
      <h2 className="mt-2 text-2xl font-light text-white">{children}</h2>
    </div>
  );
}
