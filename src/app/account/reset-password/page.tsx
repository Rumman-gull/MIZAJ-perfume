import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ResetPasswordForm from "@/components/ResetPasswordForm";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/account?auth=callback-error");

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <section className="auth-editorial" aria-label="Mizaj fragrance house">
          <Image src="/img/scene.jpg" alt="Fragrance objects arranged in a softly lit editorial still life" fill loading="eager" fetchPriority="high" sizes="(max-width: 800px) 100vw, 50vw" className="auth-editorial-image" />
          <div className="auth-editorial-shade" />
          <div className="auth-editorial-copy">
            <Link href="/" className="auth-wordmark"><strong>MIZAJ</strong><span>THE SCENT ATELIER</span></Link>
            <div><p>ACCOUNT SECURITY</p><h2>A fresh beginning, with care.</h2><span>Choose a new password to return to your personal fragrance space.</span></div>
            <span className="auth-editorial-caption">MIZAJ PERFUME · CUSTOMER ATELIER</span>
          </div>
        </section>
        <section className="auth-form-side">
          <Card className="auth-form-card">
            <CardHeader className="auth-form-heading">
              <p className="account-eyebrow">SECURE ACCOUNT ACCESS</p>
              <CardTitle>Choose a new password</CardTitle>
              <CardDescription>Set a new password for your Mizaj account.</CardDescription>
            </CardHeader>
            <CardContent><ResetPasswordForm /></CardContent>
          </Card>
          <p className="auth-privacy-note">Your password is handled securely by Supabase authentication.</p>
        </section>
      </div>
    </main>
  );
}
