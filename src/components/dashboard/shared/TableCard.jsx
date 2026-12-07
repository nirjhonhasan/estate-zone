// Card around a table. The table scrolls sideways on small screens.
export default function TableCard({ toolbar, children, empty }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card/60 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {toolbar && (
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          {toolbar}
        </div>
      )}
      {empty ? (
        <p className="px-6 py-14 text-center text-sm text-muted-foreground">{empty}</p>
      ) : (
        <div className="overflow-x-auto">{children}</div>
      )}
    </div>
  );
}
