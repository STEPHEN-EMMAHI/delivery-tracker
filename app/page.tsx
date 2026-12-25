import { redirect } from "next/navigation";

export default function LoginDefault() {
  // redirect to the admin page
  redirect("/login/admin");
}
