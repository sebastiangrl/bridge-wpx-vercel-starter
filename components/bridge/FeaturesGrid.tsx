type FeaturesGridProps = {
  data: Record<string, string>;
};

export default function FeaturesGrid({ data }: FeaturesGridProps) {
  const items = (data.items || "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h2 className="text-3xl font-semibold text-slate-900">{data.title}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article key={item} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-medium text-slate-800">{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
