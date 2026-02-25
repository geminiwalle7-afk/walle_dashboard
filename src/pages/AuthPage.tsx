import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
    return (
        <div className="flex items-center justify-center min-vh-100 min-h-screen bg-background p-4">
            <div className="w-full max-w-sm rounded-lg border bg-card text-card-foreground shadow-sm p-8 flex flex-col items-center">
                <h1 className="text-2xl font-bold tracking-tight mb-6">OpenClaw Panel</h1>
                <div className="w-full">
                    <Auth
                        supabaseClient={supabase}
                        appearance={{ theme: ThemeSupa }}
                        providers={["github", "google"]}
                        theme="dark"
                    />
                </div>
            </div>
        </div>
    );
}
