"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  KeyRound,
  MapPin,
  Package,
  Settings2,
  UserRound
} from "lucide-react";
import {
  requestOwnPasswordResetAction,
  requestPasswordResetAction,
  signInAction,
  signOutAction,
  signUpAction,
  updateProfileAction,
  type AccountActionState
} from "@/app/account/actions";
import type { CustomerProfile } from "@/lib/supabase/profiles";
import type { PerfumeProduct } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import SignOutButton from "@/components/SignOutButton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMizajStore } from "@/store/mizaj-store";

type Props = {
  authenticated: boolean;
  authNotice?: string;
  email?: string;
  profile?: CustomerProfile | null;
  profileError?: boolean;
  products?: PerfumeProduct[];
  catalogueError?: boolean;
};

const initialState: AccountActionState = {};

const authNotices: Record<string, string> = {
  "check-email": "Check your inbox to verify your email address and finish creating your account.",
  "password-updated": "Your password has been updated.",
  "signed-out": "You have been signed out.",
  "callback-error": "That verification or reset link is invalid or has expired. Please request a new one.",
  "profile-error": "You are signed in, but your profile could not be prepared. Complete or retry your profile setup below.",
  "sign-out-error": "We could not complete sign-out. Please try again."
};

const accountSections = [
  { id: "overview", label: "Overview", icon: UserRound },
  { id: "orders", label: "My orders", icon: Package },
  { id: "wishlist", label: "My wishlist", icon: Heart },
  { id: "addresses", label: "My addresses", icon: MapPin },
  { id: "profile", label: "Profile settings", icon: Settings2 },
  { id: "security", label: "Security", icon: KeyRound }
] as const;

export default function AccountExperience({
  authenticated,
  authNotice,
  email = "",
  profile,
  profileError = false,
  products = [],
  catalogueError = false
}: Props) {
  const [mode, setMode] = useState<"signin" | "register" | "reset">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [signInState, signInFormAction, signInPending] = useActionState(signInAction, initialState);
  const [signUpState, signUpFormAction, signUpPending] = useActionState(signUpAction, initialState);
  const [resetState, resetFormAction, resetPending] = useActionState(requestPasswordResetAction, initialState);
  const [profileState, profileFormAction, profilePending] = useActionState(updateProfileAction, initialState);
  const [securityState, securityFormAction, securityPending] = useActionState(requestOwnPasswordResetAction, initialState);
  const wishlist = useMizajStore((state) => state.wishlist);
  const accountSyncing = useMizajStore((state) => state.accountSyncing);
  const displayName = profile?.full_name?.trim() || email.split("@")[0] || "Mizaj customer";
  const initials = displayName.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");

  if (authenticated) {
    return (
      <main className="account-page">
        <div className="account-shell">
          <header className="account-heading">
            <div>
              <p className="account-eyebrow">THE MIZAJ ATELIER · YOUR ACCOUNT</p>
              <h1>Your account</h1>
              <p>Welcome back, {displayName}. Your fragrance journey, gathered in one place.</p>
            </div>
            <form action={signOutAction}><SignOutButton /></form>
          </header>

          {authNotice && authNotices[authNotice] && (
            <Alert className="account-alert">
              <AlertTitle>Account update</AlertTitle>
              <AlertDescription>{authNotices[authNotice]}</AlertDescription>
            </Alert>
          )}
          {profileError && (
            <Alert className="account-alert" variant="destructive">
              <AlertTitle>Profile unavailable</AlertTitle>
              <AlertDescription>We could not load your profile. Refresh the page or try again later.</AlertDescription>
            </Alert>
          )}
          {accountSyncing && <p className="account-sync-status" role="status">Finishing account synchronization…</p>}

          <Tabs value={activeSection} onValueChange={setActiveSection} orientation="vertical" className="account-layout">
            <aside className="account-sidebar">
              <Card className="account-identity-card">
                <CardContent className="account-identity">
                  <Avatar size="lg" className="account-avatar">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <strong>{displayName}</strong>
                    <span title={email}>{email}</span>
                  </div>
                </CardContent>
              </Card>
              <TabsList className="account-tabs-list" aria-label="Account sections">
                {accountSections.map(({ id, label, icon: Icon }) => (
                  <TabsTrigger key={id} value={id} className="account-tab-trigger">
                    <Icon aria-hidden="true" />{label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Separator className="account-sidebar-separator" />
              <Link className="account-back-link" href="/shop">Continue shopping <ArrowRight size={15} /></Link>
            </aside>

            <section className="account-main">
              <TabsContent value="overview">
                <div className="account-section-heading">
                  <p className="account-eyebrow">A PERSONAL SPACE</p>
                  <h2>Good to have you back.</h2>
                  <p>Keep your details current and return to the scents you have saved.</p>
                </div>
                <div className="account-overview-grid">
                  <Card className="account-panel account-profile-summary">
                    <CardHeader>
                      <CardDescription>ACCOUNT DETAILS</CardDescription>
                      <CardTitle>{displayName}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{email}</p>
                      {profile?.phone && <p>{profile.phone}</p>}
                      <Button variant="link" className="account-inline-link" onClick={() => setActiveSection("profile")}>Edit profile <ArrowRight /></Button>
                    </CardContent>
                  </Card>
                  <Card className="account-panel">
                    <CardHeader>
                      <CardDescription>YOUR SAVED EDIT</CardDescription>
                      <CardTitle>{wishlist.length} {wishlist.length === 1 ? "fragrance" : "fragrances"}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>Return to the fragrances you have kept close.</p>
                      <Button variant="link" className="account-inline-link" onClick={() => setActiveSection("wishlist")}>View wishlist <ArrowRight /></Button>
                    </CardContent>
                  </Card>
                  <Card className="account-panel">
                    <CardHeader>
                      <CardDescription>ORDER HISTORY</CardDescription>
                      <CardTitle>Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>Order history is not connected to this account portal yet.</p>
                      <Button variant="link" className="account-inline-link" onClick={() => setActiveSection("orders")}>Order information <ArrowRight /></Button>
                    </CardContent>
                  </Card>
                  <Card className="account-panel">
                    <CardHeader>
                      <CardDescription>DELIVERY DETAILS</CardDescription>
                      <CardTitle>Addresses</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>Address management is not configured in this account portal.</p>
                      <Button variant="link" className="account-inline-link" onClick={() => setActiveSection("addresses")}>Address information <ArrowRight /></Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="orders">
                <SectionHeading eyebrow="YOUR PURCHASES" title="My orders" description="Order records are shown here when order history is connected to the account." />
                <Card className="account-empty-panel">
                  <CardContent>
                    <Package aria-hidden="true" />
                    <Badge variant="outline">Not connected</Badge>
                    <h3>Order history is not available here yet.</h3>
                    <p>This account currently has no order-history integration. If you need help with an existing purchase, please contact customer care.</p>
                    <Button asChild variant="outline" className="account-secondary-button"><Link href="/contact">Contact customer care</Link></Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wishlist">
                <SectionHeading eyebrow="FRAGRANCES TO RETURN TO" title="My wishlist" description="Your saved fragrances, ready when you are." />
                {catalogueError ? (
                  <Alert variant="destructive" className="account-alert">
                    <AlertTitle>Wishlist products unavailable</AlertTitle>
                    <AlertDescription>We could not load the current catalogue. Your saved wishlist remains unchanged; try refreshing shortly.</AlertDescription>
                  </Alert>
                ) : products.filter((product) => wishlist.includes(product.slug)).length > 0 ? (
                  <div className="account-wishlist-grid">
                    {products.filter((product) => wishlist.includes(product.slug)).map((product) => (
                      <ProductCard key={product.id} product={product} appearance="light" />
                    ))}
                  </div>
                ) : (
                  <Card className="account-empty-panel">
                    <CardContent>
                      <Heart aria-hidden="true" />
                      <h3>{wishlist.length ? "Your saved fragrances are being checked." : "Your wishlist is waiting."}</h3>
                      <p>{wishlist.length ? "Saved items may be unavailable in the current catalogue." : "Save a fragrance while exploring and it will be collected here."}</p>
                      <Button asChild className="account-primary-button"><Link href="/shop">Explore fragrances</Link></Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="addresses">
                <SectionHeading eyebrow="DELIVERY DETAILS" title="My addresses" description="Manage delivery details for future orders." />
                <Card className="account-empty-panel">
                  <CardContent>
                    <MapPin aria-hidden="true" />
                    <Badge variant="outline">Not connected</Badge>
                    <h3>Address book is not available here yet.</h3>
                    <p>Saved address storage is not represented in the current account schema, so addresses cannot be safely added or changed here.</p>
                    <Button asChild variant="outline" className="account-secondary-button"><Link href="/contact">Contact customer care</Link></Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile">
                <SectionHeading eyebrow="YOUR DETAILS" title="Profile settings" description="Keep the information associated with your Mizaj account up to date." />
                <ProfileForm
                  email={email}
                  initialName={profile?.full_name ?? ""}
                  initialPhone={profile?.phone ?? ""}
                  state={profileState}
                  action={profileFormAction}
                  pending={profilePending}
                />
              </TabsContent>

              <TabsContent value="security">
                <SectionHeading eyebrow="ACCOUNT SECURITY" title="Security" description="Protect your account and manage password access." />
                <Card className="account-panel account-security-panel">
                  <CardHeader>
                    <CardTitle>Password</CardTitle>
                    <CardDescription>Request a secure password reset link for {email}.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form action={securityFormAction}>
                      {securityState.error && <ActionFeedback error={securityState.error} />}
                      {securityState.message && <ActionFeedback message={securityState.message} />}
                      <Button type="submit" disabled={securityPending} className="account-primary-button">
                        {securityPending ? "Sending link…" : "Send password reset link"}
                      </Button>
                    </form>
                    <Separator className="my-6" />
                    <form action={signOutAction}><SignOutButton /></form>
                  </CardContent>
                </Card>
              </TabsContent>
            </section>
          </Tabs>
        </div>
      </main>
    );
  }

  const state = mode === "signin" ? signInState : mode === "register" ? signUpState : resetState;
  const pending = mode === "signin" ? signInPending : mode === "register" ? signUpPending : resetPending;
  const action = mode === "signin" ? signInFormAction : mode === "register" ? signUpFormAction : resetFormAction;

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <section className="auth-editorial" aria-label="Mizaj fragrance house">
          <Image
            src="/img/scene.jpg"
            alt="Fragrance objects arranged in a softly lit editorial still life"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 800px) 100vw, 50vw"
            className="auth-editorial-image"
          />
          <div className="auth-editorial-shade" />
          <div className="auth-editorial-copy">
            <Link href="/" className="auth-wordmark"><strong>MIZAJ</strong><span>THE SCENT ATELIER</span></Link>
            <div>
              <p>THE ART OF PERSONAL SCENT</p>
              <h2>A fragrance is a feeling you carry with you.</h2>
              <span>Enter your account to keep your Mizaj experience close.</span>
            </div>
            <span className="auth-editorial-caption">MIZAJ PERFUME · CUSTOMER ATELIER</span>
          </div>
        </section>

        <section className="auth-form-side">
          <Card className="auth-form-card">
            <CardHeader className="auth-form-heading">
              <p className="account-eyebrow">{mode === "register" ? "BEGIN YOUR JOURNEY" : mode === "reset" ? "ACCOUNT SUPPORT" : "WELCOME BACK"}</p>
              <CardTitle>
                {mode === "signin" ? "Sign in to Mizaj" : mode === "register" ? "Create your account" : "Reset your password"}
              </CardTitle>
              <CardDescription>
                {mode === "signin"
                  ? "Your personal fragrance space is just ahead."
                  : mode === "register"
                    ? "Create an account to keep your saved fragrances and details together."
                    : "We will send a secure password reset link to your email."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {authNotice && authNotices[authNotice] && <ActionFeedback message={authNotices[authNotice]} />}
              {state.error && <ActionFeedback error={state.error} />}
              {state.message && <ActionFeedback message={state.message} />}

              <form className="auth-form" action={action}>
                {mode === "register" && (
                  <div className="auth-field">
                    <Label htmlFor="register-full-name">Full name</Label>
                    <Input id="register-full-name" name="full_name" autoComplete="name" minLength={2} maxLength={100} required className="auth-input" />
                  </div>
                )}
                <div className="auth-field">
                  <Label htmlFor={`${mode}-email`}>Email address</Label>
                  <Input id={`${mode}-email`} name="email" type="email" autoComplete="email" maxLength={254} required className="auth-input" />
                </div>
                {mode !== "reset" && (
                  <>
                    <div className="auth-field">
                      <div className="auth-label-row">
                        <Label htmlFor={`${mode}-password`}>{mode === "register" ? "Create password" : "Password"}</Label>
                        {mode === "signin" && <Button type="button" variant="link" size="xs" className="auth-text-action" onClick={() => setMode("reset")}>Forgot password?</Button>}
                      </div>
                      <div className="auth-password-wrap">
                        <Input
                          id={`${mode}-password`}
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete={mode === "signin" ? "current-password" : "new-password"}
                          minLength={8}
                          maxLength={72}
                          required
                          className="auth-input"
                        />
                        <Button type="button" variant="ghost" size="icon" className="auth-visibility-button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                          {showPassword ? <EyeOff /> : <Eye />}
                        </Button>
                      </div>
                    </div>
                    {mode === "register" && (
                      <>
                        <div className="auth-field">
                          <Label htmlFor="register-password-confirmation">Confirm password</Label>
                          <Input
                            id="register-password-confirmation"
                            name="password_confirmation"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            minLength={8}
                            maxLength={72}
                            required
                            className="auth-input"
                          />
                        </div>
                        <p className="auth-password-hint">Use 8–72 characters. Your password and confirmation must match.</p>
                      </>
                    )}
                  </>
                )}
                <Button type="submit" disabled={pending} className="auth-submit">
                  {pending
                    ? mode === "signin" ? "Signing in…" : mode === "register" ? "Creating account…" : "Sending link…"
                    : mode === "signin" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}
                </Button>
              </form>

              <div className="auth-form-footer">
                {mode === "signin" && <p>New to Mizaj? <Button type="button" variant="link" size="sm" onClick={() => setMode("register")}>Create an account</Button></p>}
                {mode === "register" && <p>Already have an account? <Button type="button" variant="link" size="sm" onClick={() => setMode("signin")}>Sign in</Button></p>}
                {mode === "reset" && <p>Remembered your password? <Button type="button" variant="link" size="sm" onClick={() => setMode("signin")}>Return to sign in</Button></p>}
              </div>
            </CardContent>
          </Card>
          <p className="auth-privacy-note">Your account is protected by Mizaj and Supabase authentication.</p>
        </section>
      </div>
    </main>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="account-section-heading">
      <p className="account-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ActionFeedback({ error, message }: { error?: string; message?: string }) {
  return (
    <Alert variant={error ? "destructive" : "default"} className="auth-feedback">
      <AlertTitle>{error ? "Please check your details" : "A note from Mizaj"}</AlertTitle>
      <AlertDescription>{error ?? message}</AlertDescription>
    </Alert>
  );
}

function ProfileForm({
  email,
  initialName,
  initialPhone,
  state,
  action,
  pending
}: {
  email: string;
  initialName: string;
  initialPhone: string;
  state: AccountActionState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  return (
    <Card className="account-panel account-profile-form">
      <CardContent>
        <form className="account-profile-fields" action={action}>
          <div className="auth-field">
            <Label htmlFor="account-email">Email address</Label>
            <Input id="account-email" value={email} readOnly autoComplete="email" className="account-readonly-input" />
            <span className="account-field-hint">Your email is used to sign in and cannot be changed here.</span>
          </div>
          <div className="auth-field">
            <Label htmlFor="account-full-name">Full name</Label>
            <Input id="account-full-name" name="full_name" defaultValue={initialName} autoComplete="name" minLength={2} maxLength={100} required className="auth-input" />
          </div>
          <div className="auth-field">
            <Label htmlFor="account-phone">Phone number <span className="account-optional">(optional)</span></Label>
            <Input id="account-phone" name="phone" defaultValue={initialPhone} autoComplete="tel" maxLength={30} className="auth-input" />
          </div>
          {state.error && <ActionFeedback error={state.error} />}
          {state.message && <ActionFeedback message={state.message} />}
          <Button type="submit" disabled={pending} className="account-primary-button">
            {pending ? "Saving details…" : "Save profile"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
