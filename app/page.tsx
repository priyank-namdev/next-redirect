export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { v4 as uuid } from "uuid";

export default async function Home() {
  const id = uuid();             // generate UUID
  redirect(`/chat/${id}`);      // redirect to dynamic routed
}
