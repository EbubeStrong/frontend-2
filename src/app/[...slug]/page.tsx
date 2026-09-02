import { redirect } from "next/navigation";

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (slug.join("/") !== "not-found") {
    redirect("/not-found");
  }
  return null;
}
