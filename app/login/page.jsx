import { redirect } from "next/navigation";

export default function LoginDefault() {
  // redirect login to the admin page
  redirect("/login/admin");
}
