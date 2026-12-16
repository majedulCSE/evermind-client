import { Suspense } from "react";
import PublicLessons from "./PublicLessons";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Public Lessons | Evermind" };

export default function LessonsPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <PublicLessons />
    </Suspense>
  );
}
