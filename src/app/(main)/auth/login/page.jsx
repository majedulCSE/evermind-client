import { Suspense } from "react";
import LoginForm from "./LoginForm";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Login | Evermind" };

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <LoginForm />
    </Suspense>
  );
}
