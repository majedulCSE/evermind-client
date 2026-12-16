import HeroSlider from "@/components/home/HeroSlider";
import LessonsSection from "@/components/home/LessonsSection";
import WhyLearning from "@/components/home/WhyLearning";
import TopContributors from "@/components/home/TopContributors";
import CtaBand from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <LessonsSection endpoint="/lessons/featured" eyebrow="Featured" title="Featured life" highlight="lessons" text="Hand-picked by our admins because they are honest, useful and well told." />
      <WhyLearning />
      <TopContributors />
      <LessonsSection endpoint="/lessons/most-saved" eyebrow="Most saved" title="Lessons people keep" highlight="coming back to" text="The stories readers saved to their favorites the most." shaded />
      <CtaBand />
    </>
  );
}
