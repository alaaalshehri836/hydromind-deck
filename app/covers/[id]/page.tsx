import { COVERS } from "@/covers/registry";
import Viewer from "./Viewer";

export function generateStaticParams() {
  return COVERS.map((c) => ({ id: c.id }));
}

export default async function Page({ params }: PageProps<"/covers/[id]">) {
  const { id } = await params;
  return <Viewer id={id} />;
}
