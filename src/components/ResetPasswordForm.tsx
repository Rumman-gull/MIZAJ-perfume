"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { updatePasswordAction, type AccountActionState } from "@/app/account/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AccountActionState = {};

export default function ResetPasswordForm() {
  const [showPasswords, setShowPasswords] = useState(false);
  const [state, formAction, pending] = useActionState(updatePasswordAction, initialState);

  return (
    <form className="auth-form" action={formAction}>
      {state.error && (
        <Alert variant="destructive" className="auth-feedback">
          <AlertTitle>Password could not be updated</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      <div className="auth-field">
        <Label htmlFor="reset-password">New password</Label>
        <div className="auth-password-wrap">
          <Input
            id="reset-password"
            name="password"
            type={showPasswords ? "text" : "password"}
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            required
            className="auth-input"
          />
          <Button type="button" variant="ghost" size="icon" className="auth-visibility-button" onClick={() => setShowPasswords((shown) => !shown)} aria-label={showPasswords ? "Hide passwords" : "Show passwords"} aria-pressed={showPasswords}>
            {showPasswords ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>
      <div className="auth-field">
        <Label htmlFor="reset-password-confirmation">Confirm new password</Label>
        <Input
          id="reset-password-confirmation"
          name="password_confirmation"
          type={showPasswords ? "text" : "password"}
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          className="auth-input"
        />
        <span className="auth-password-hint">Use 8–72 characters. Both password fields must match.</span>
      </div>
      <Button type="submit" disabled={pending} className="auth-submit">
        {pending ? "Updating password…" : "Update password"}
      </Button>
      <p className="auth-form-footer"><Link href="/account">Return to sign in</Link></p>
    </form>
  );
}
