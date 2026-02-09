import Image from "next/image";

import fs from "fs";
import path from "path";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

import WhyChooseUs from "@/components/WhyChooseUs";
import OurProcess from "@/components/OurProcess";

export default function Home() {
  const services = [
    { id: "additions", name: "New building projects", image: "/services-images/framing.jpg", description: "Expand your living space with custom additions." },
    { id: "electrical", name: "Electrical", image: "/services-images/electrical.jpg", description: "Safe and efficient wiring for your entire home." },
    { id: "plumbing", name: "Plumbing", image: "/services-images/plumbing.jpg", description: "Expert piping and fixture solutions." },
    { id: "framing", name: "Framing", image: "/services-images/framing.jpg", description: "The skeletal strength your home deserves." },
    { id: "drywall", name: "Drywall", image: "/services-images/drywall.jpg", description: "Seamless wall installation and repair services." },
    { id: "interior", name: "Painting exterior/ interior", image: "/services-images/painting.jpg", description: "Vibrant colors to refresh your spaces." },
    { id: "roofing", name: "Roofing", image: "/services-images/roofing.jpg", description: "Top-tier protection for your family and assets." },
    { id: "siding", name: "Siding", image: "/services-images/siding.jpg", description: "Premium exterior cladding for weather protection." },
    { id: "flooring", name: "Flooring", image: "/services-images/flooring.jpg", description: "Durable and beautiful flooring for every room." },
    { id: "kitchen", name: "Kitchen renovations", image: "/services-images/kitchen-renovation.jpg", description: "Gourmet kitchens tailored to your lifestyle." },
    { id: "basement", name: "Basement finishing", image: "/services-images/basement-finishing.jpg", description: "Transform your basement into a cozy retreat." },
    { id: "bathroom", name: "Bathrooms remodeling", image: "/services-images/bathroom-remodelling.jpg", description: "Modern designs for your private sanctuary." },
  ];

  // Read gallery images
  const galleryDir = path.join(process.cwd(), "public", "gallery");
  let galleryImages: string[] = [];
  try {
    const files = fs.readdirSync(galleryDir);
    galleryImages = files
      .filter((file) => /\.(jpg|jpeg|png)$/i.test(file))
      .map((file) => `/gallery/${file}`);
  } catch (error) {
    console.error("Error reading gallery images:", error);
  }

  return (
    <main>
      <nav className="navbar">
        <div className="logo">
          <Image
            src="/logo.jpg"
            alt="Logo"
            width={80}
            height={80}
            className="logo-image"
          />
          <span>ATL Great Construction</span>
        </div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <a href="#contact" className="btn-primary">Contact Us</a>
        </div>
      </nav>

      <Hero />

      <WhyChooseUs />

      <Services services={services} />

      <OurProcess />

      <Gallery images={galleryImages} />

      <Contact />

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} ATL Great Construction. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

