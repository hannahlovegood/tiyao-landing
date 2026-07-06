import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { FeaturedSection } from "@/components/FeaturedSection";
import MoreStories from "@/components/MoreStories";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <div className="mt-7 mx-auto flex flex-col justify-between min-h-adjusted w-full">
        <main className="flex flex-col justify-evenly">
          <div className="px-6 md:px-14 lg:px-16 flex flex-col justify-center w-screen mx-auto lg:max-w-7xl xl:max-w-[84rem]">
            <Hero />
            <FeaturedSection />
            <MoreStories />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
