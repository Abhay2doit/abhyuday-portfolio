import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const ContactSection = () => (
  <footer id="contact" className="bio-contact anchor-section" aria-labelledby="contact-title">
    <div className="container mx-auto">
      <div className="bio-reach" data-reveal>
        <h2 id="contact-title">
          <a href={`mailto:${profile.email}`}>
            Let’s talk
            <span><ArrowUpRight strokeWidth={1.5} aria-hidden="true" /></span>
          </a>
        </h2>
        <div className="bio-channels">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="tel:+919770324776">+91 97703 24776</a>
          <div>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={16} /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
          </div>
        </div>
      </div>
      <div className="bio-colophon">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
        <a href="#main-content">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
);

export default ContactSection;
