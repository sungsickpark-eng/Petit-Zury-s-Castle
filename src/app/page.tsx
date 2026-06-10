import Hero from "@/components/Hero";
import About from "@/components/About";
import Hobbies from "@/components/Hobbies";
import Favorites from "@/components/Favorites";
import DinoTop5 from "@/components/DinoTop5";
import Gallery from "@/components/Gallery";
import Dream from "@/components/Dream";
import VisitorMessage from "@/components/VisitorMessage";
import Guestbook from "@/components/Guestbook";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <About />
      <Hobbies />
      <Favorites />
      <DinoTop5 />
      <Gallery />
      <Dream />
      <VisitorMessage />
      <Guestbook />
    </main>
  );
}
