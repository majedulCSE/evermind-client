import Link from "next/link";
import Logo from "@/components/Logo";

// no navbar and no footer here, as required
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
      <Logo />
      <p className="text-gradient mt-10 font-display text-8xl font-bold">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page got lost</h1>
      <p className="mt-2 text-sm text-muted">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </div>
  );
}
