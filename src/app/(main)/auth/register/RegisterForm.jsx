"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Mail, Lock, Link2, Upload, ArrowRight } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/providers/AuthProvider";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";
import AuthField from "@/components/ui/AuthField";
import { Avatar, Spinner, PageLoader } from "@/components/ui/kit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!EMAIL_RE.test(f.email)) e.email = "Enter a valid email address";
  if (f.photoURL && !/^https?:\/\/.+/i.test(f.photoURL)) e.photoURL = "Photo URL must start with http:// or https://";
  if (f.password.length < 6) e.password = "At least 6 characters";
  else if (!/[A-Z]/.test(f.password)) e.password = "Add at least one uppercase letter";
  else if (!/[a-z]/.test(f.password)) e.password = "Add at least one lowercase letter";
  return e;
}

export default function RegisterForm() {
  const router = useRouter();
  const redirect = safePath(useSearchParams().get("redirect"), "/dashboard");
  const { user, loading } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    if (!loading && user) router.replace(redirect);
  }, [loading, user, redirect, router]);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, photoURL: url }));
      notify.success("Photo uploaded");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    // role and isPremium are never sent: every new account starts as a normal Free user
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      image: form.photoURL || undefined,
    });
    setBusy(false);
    if (error) {
      const msg = error.message || "Registration failed";
      if (/exist|already/i.test(msg)) setErrors({ email: "An account with this email already exists" });
      notify.error(msg);
      return;
    }
    notify.success("Account created. Welcome to Evermind!");
    router.replace(redirect);
  };

  const google = async () => {
    setGoogleBusy(true);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: redirect });
    if (error) {
      setGoogleBusy(false);
      notify.error(error.message || "Google sign up failed");
    }
  };

  if (loading || user) return <PageLoader />;

  return (
    <div className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center px-4 py-10">
      <div className="card w-full max-w-lg p-6 shadow-xl sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-muted">Start keeping the lessons life gives you</p>
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          <AuthField id="name" icon={<User size={17} />} label="Full name" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Your name" error={errors.name} />
          <AuthField id="email" icon={<Mail size={17} />} label="Email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="name@example.com" error={errors.email} />
          <div>
            <AuthField id="photo" icon={<Link2 size={17} />} label="Photo URL (optional)" type="url" value={form.photoURL} onChange={set("photoURL")} placeholder="https://..." error={errors.photoURL} />
            <div className="mt-2 flex items-center gap-3">
              <Avatar src={form.photoURL} name={form.name} size={40} />
              <label className="btn btn-ghost btn-sm cursor-pointer">
                {uploading ? <Spinner size={14} /> : <Upload size={14} />} {uploading ? "Uploading..." : "Upload a photo instead"}
                <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
              </label>
            </div>
          </div>
          <AuthField id="password" icon={<Lock size={17} />} label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} placeholder="6+ characters, upper and lower case" error={errors.password} />

          <button type="submit" disabled={busy || uploading} className="btn btn-primary w-full py-3">
            {busy ? <Spinner size={18} className="text-white" /> : <>Sign up <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-line" /><span className="text-xs text-muted">or</span><span className="h-px flex-1 bg-line" /></div>
        <button onClick={google} disabled={googleBusy} className="btn btn-ghost w-full py-3">
          {googleBusy ? <Spinner size={18} /> : <FaGoogle size={17} className="text-[#ea4335]" />} Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href={`/auth/login?redirect=${encodeURIComponent(redirect)}`} className="font-bold text-accent hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
