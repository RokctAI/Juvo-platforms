/**
 * Where the sign-in sends people (auth_sdk's middleware: / goes to /handson).
 * Without this page logging in ended in "page not found" (agent queue item 664).
 *
 * The same as this site's own / (app/(chat)/page.tsx): the manager's pages.
 */
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function SignedInHome() {
  redirect("/manager");
}
