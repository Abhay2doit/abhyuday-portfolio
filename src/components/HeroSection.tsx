import { Download } from "lucide-react";
import { sitePath } from "@/data/profile";
import DeliveryLoop from "@/components/DeliveryLoop";

const HeroSection = () => (
  <section className="hero-section" aria-labelledby="intro-title">
    <div className="container mx-auto px-4 md:px-8">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-role hero-enter hero-enter-1">Forward-Deployed Engineer <span>/ Solutions Architect</span></p>
          <h1 id="intro-title" className="hero-title hero-enter hero-enter-2">
            I build AI systems.<br /><span>With customers.</span><br />Through to rollout.
          </h1>
          <p className="hero-description hero-enter hero-enter-3">
            I’m Abhyuday. I turn customer problems into applied AI solutions and enterprise integrations, then make the tools and delivery practices reusable for the next project.
          </p>
          <div className="hero-actions hero-enter hero-enter-4">
            <a className="action-link" href="#projects">View selected work</a>
            <a className="text-link" href={sitePath("/Abhyuday_Bhadauriya_Resume.pdf")} download><Download aria-hidden="true" size={16} /> Download résumé</a>
          </div>
          <p className="hero-location hero-enter hero-enter-4">Currently at <strong>Enterpret</strong><span aria-hidden="true">·</span>Bengaluru, India</p>
        </div>
        <div className="hero-aside hero-enter hero-enter-3"><DeliveryLoop /></div>
      </div>
      <div className="hero-bottom"><p>Close to the customer.<br /><strong>Hands-on with the engineering.</strong></p><a href={sitePath("/ai-corner/")}>Explore my AI work</a></div>
    </div>
  </section>
);

export default HeroSection;
