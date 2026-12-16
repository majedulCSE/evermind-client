import { Suspense } from "react";
import RegisterForm from "./RegisterForm";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Sign up | Evermind" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RegisterForm />
    </Suspense>
  );
}
