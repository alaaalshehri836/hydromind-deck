import { redirect } from "next/navigation";

/** The home page opens the presentation. */
export default function Home() {
  redirect("/deck");
}
