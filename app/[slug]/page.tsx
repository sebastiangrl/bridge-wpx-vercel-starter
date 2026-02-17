import { notFound } from "next/navigation";
import ComponentResolver from "../../components/bridge/ComponentResolver";
import { fetchBridgePage } from "../../lib/bridge-api";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 60;

export default async function BridgePage({ params }: PageProps) {
  const { slug } = await params;
  const page = await fetchBridgePage(slug);

  if (!page) notFound();

  return (
    <main className="min-h-screen bg-slate-50">
      <ComponentResolver sections={page.layout.sections} />
    </main>
  );
}
