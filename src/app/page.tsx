import { redirect } from "next/navigation";

export default function Home() {
  // Directly route to the default backoffice module for now
  redirect("/dashboard");
}
