import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Today, Pages, Engine, More, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Today />
        <Pages />
        <Engine />
        <More />
        <Final />
      </main>
    </>
  );
}
