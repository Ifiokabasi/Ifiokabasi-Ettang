// src/app/page.tsx

import Nav           from "./components/nav/Nav";
import Hero          from "./components/hero/Hero";
import FeaturedStory from "./components/featured/FeaturedStory";
import RecentStories from "./components/stories/RecentStories";
import BottomPanels  from "./components/fieldnotes/BottomPanels";
import Footer        from "./components/footer/Footer";
import ScrollReveal  from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <FeaturedStory />
      <RecentStories />
      <BottomPanels />
      <Footer />
      <ScrollReveal />
    </>
  );
}
