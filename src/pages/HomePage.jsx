
import Approach from "../components/Home/Approach";
import ContactCTA from "../components/Home/ContactCTA";
import Hero from "../components/Home/Hero";
import WorkProcess from "../components/Home/WorkProcess";

export default function Home() {
  return (
    <>
      {/* Introduction and automatic project slider */}

      <Hero />
      {/* Development approach and working princiPPples */}
      <Approach />
      < WorkProcess />
      < ContactCTA/>
    </>
  );
}
