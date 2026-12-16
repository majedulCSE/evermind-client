import { Suspense } from "react";
import SuccessClient from "./SuccessClient";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Payment | Evermind" };

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SuccessClient />
    </Suspense>
  );
}
