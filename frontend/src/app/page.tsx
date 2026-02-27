import HomeAbout from "@/components/landing/home-learning";
import HomeAssistants from "@/components/landing/home-assistants";
import HeroHome from "@/components/landing/home-hero";
import Footer from "@/components/landing/footer";
import { HomeNav } from "@/components/landing/home-nav";

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <HomeNav />

      {/* Section Home */}
      <section id="home">
        <HeroHome />
      </section>

      <div className="scale-x-[-1] bg-[url('/images/bg-smooth.jpg')] bg-[length:110%_110%] bg-center bg-no-repeat">
        <div className="scale-x-[-1]">
          {/* Section About */}
          <section id="about">
            <HomeAbout />
          </section>

          {/* Section Assistants */}
          <section id="assistants">
            <HomeAssistants />
          </section>
        </div>
      </div>

      {/* Section Contact */}
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}
