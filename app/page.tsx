import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Favourites from "@/components/Favourites";
import Story from "@/components/Story";
import TrustBar from "@/components/TrustBar";
import Occasions from "@/components/Occasions";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Categories />
      <Favourites />
      <Story />
      <TrustBar />
      <Occasions />
      <Newsletter />
      <Footer />
    </main>
  );
}
