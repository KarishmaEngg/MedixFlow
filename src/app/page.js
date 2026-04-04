import Image from "next/image";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import ExploreSection from "../../components/ExploreSection";
import ProductSection from "../../components/ProductSection";
import Contact from "../../components/Contct";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <> 
  
  <Navbar />
  <HeroSection />
  <ExploreSection />
  <ProductSection />
  <Contact /> 
  <Footer />
  </>
  );
}