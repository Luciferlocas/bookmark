import Login from "@/components/auth/login";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    redirect("/dashboard")
  ) : (
    <div className="w-screen min-h-dvh flex flex-col items-center justify-center">
      <Login />
    </div>
  );
}
