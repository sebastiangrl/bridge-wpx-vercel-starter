type HeroAProps = {
  data: Record<string, string>;
};

export default function HeroA({ data }: HeroAProps) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">{data.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{data.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">{data.description}</p>
      <a
        href={data.ctaUrl || "#"}
        className="mt-8 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        {data.ctaText || "Comenzar"}
      </a>
    </section>
  );
}
