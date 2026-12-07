// A titled block inside the filter panel
export default function FilterSection({ title, children }) {
  return (
    <fieldset className="border-t border-white/10 pt-5">
      <legend className="sr-only">{title}</legend>
      <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-white/50">{title}</p>
      {children}
    </fieldset>
  );
}
