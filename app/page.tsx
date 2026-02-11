"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={["google"]}
        localization={{
          variables: {
            sign_in: {
              email_label: "Email",
              password_label: "Senha",
              button_label: "Entrar",
            },
          },
        }}
      />
    </div>
  );
}
