type CtaBannerProps = {
  data: Record<string, string>;
};

export default function CtaBanner({ data }: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <div className="rounded-2xl bg-slate-900 p-8 text-white">
        <h3 className="text-2xl font-semibold">{data.title}</h3>
        <a
          href={data.buttonUrl || "#"}
          className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-900"
        >
          {data.buttonText || "Continuar"}
        </a>
      </div>
    </section>
  );
}
