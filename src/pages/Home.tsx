import Cards from "../components/Cards";
import CardsPages from "../components/CardsPages";
import Costumers from "../components/Costumers";
import Cta from "../components/Cta";
import Hero from "../components/Hero";
import Questios from "../components/Questios";
import Sponsors from "../components/Sponsors";
import SubHero from "../components/SubHero";

export default function Home() {
  return (
    <main className="container mx-auto p-6 bg-">
      <Hero />
      <Sponsors />
      <SubHero />
      <Cards />
      <CardsPages />
      <Costumers />
      <Questios />
      <Cta />
    </main>
  );
}
