import { ArrowUpRight } from "lucide-react";
import { sitePath } from "@/data/profile";

const quoteSource = "https://allaboutstevejobs.com/videos/keynotes/wwdc_1997_closing_chat";

const ApproachSection = () => (
  <section id="approach" className="bio-practice anchor-section" aria-labelledby="approach-title">
    <div className="container mx-auto" id="skills">
      <div data-reveal className="bio-split">
        <h2 id="approach-title">Approach</h2>
        <div>
          <figure>
            <blockquote cite={quoteSource}>
              “You’ve got to start with the customer experience and work backwards to the technology.”
            </blockquote>
            <figcaption>
              <span>Steve Jobs</span>
              <a href={quoteSource} target="_blank" rel="noopener noreferrer">
                WWDC 1997 <ArrowUpRight size={15} aria-hidden />
              </a>
            </figcaption>
          </figure>
          <p>
            I measure success by what customers can do on their own. I built seven self-serve connectors so
            teams could bring in data from sources like Salesforce, Zendesk and Snowflake without waiting for
            an engineer.
          </p>
          <div className="bio-notes">
            <a href={sitePath("/ai-corner/workflows/")}>How I use AI <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href={sitePath("/ai-corner/reading/")}>Reading notes <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ApproachSection;
