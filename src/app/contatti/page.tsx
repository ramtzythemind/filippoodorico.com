import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Contatta Filippo Odorico, fonico e light designer freelance: email, telefono e social per preventivi e disponibilità.",
};

export default function Contatti() {
  return (
    <div className="page">
      <div className="container">
        <Reveal>
          <p className="kicker">Contatti</p>
          <h1 className="page-title">Parliamone.</h1>
          <p className="page-intro">
            Raccontami del tuo evento: data, location e di cosa hai bisogno.
            Rispondo in fretta.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <ul className="contact-list">
              <li>
                <a href="mailto:odorico.filippo@gmail.com">
                  <span className="c-label">Email</span>
                  <span className="c-value">odorico.filippo@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+390000000000">
                  <span className="c-label">Telefono</span>
                  <span className="c-value">+39 000 000 0000</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                  <span className="c-label">Instagram</span>
                  <span className="c-value">@filippo.odorico</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
                  <span className="c-label">LinkedIn</span>
                  <span className="c-value">Filippo Odorico</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
