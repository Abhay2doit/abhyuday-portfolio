import { profile } from "@/data/profile";

const CustomerFirstSection = () => (
  <section id="customer-first" className="bio-intro anchor-section" aria-labelledby="customer-first-title">
    <div className="container mx-auto bio-split" data-reveal>
      <h2 id="customer-first-title">About me</h2>
      <div>
        <p>
          I’ve spent over a decade in enterprise software as an engineer and team lead. I’ve helped customers
          connect their systems, automate manual work and bring AI into their day-to-day operations.
        </p>
        <div className="bio-clients">
          <h3 id="clients-title">Clients I’ve worked with</h3>
          <ul aria-labelledby="clients-title">
            {profile.clients.map((client) => <li key={client}>{client}</li>)}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default CustomerFirstSection;
