"use client";

import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/icons";
import { supabase } from "@/lib/supabase/client";

export default function Login() {
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) console.error(error.message);
  };

  return (
    <Button
      onClick={handleLogin}
      className="bg-blue-500/20 dark:hover:bg-blue-500/10 text-white"
    >
      <GoogleIcon /> Sign in with Google
    </Button>
  );
}
