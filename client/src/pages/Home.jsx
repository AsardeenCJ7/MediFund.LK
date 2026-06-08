import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import FutureCampaign from "../components/home/FutureCampaign";
import TrustSection from "../components/home/TrustSection";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FutureCampaign />
      <TrustSection />
      <CTASection />
    </>
  );
}
