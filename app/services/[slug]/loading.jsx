export default function ServiceLoading() {
  return (
    <section className="bg-brand-offwhite pt-32 pb-20 border-b border-brand-border">
      <div className="container-shell animate-pulse space-y-6">
        <div className="h-4 w-48 rounded bg-brand-border" />
        <div className="h-12 w-3/4 max-w-xl rounded-xl bg-brand-border" />
        <div className="h-6 w-2/3 max-w-lg rounded bg-brand-border" />
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="h-44 rounded-2xl bg-white border border-brand-border" />
          <div className="h-44 rounded-2xl bg-white border border-brand-border" />
          <div className="h-44 rounded-2xl bg-white border border-brand-border" />
        </div>
      </div>
    </section>
  );
}
