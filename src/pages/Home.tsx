import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Hero } from "./Home/Hero";
import { FeaturedJobs } from "./Home/FeaturedJobs";
import { Newsletter } from "./Home/Newsletter";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary selection:text-secondary">
      <Navbar />
      <main className="grow">
        <Hero />
        <FeaturedJobs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
