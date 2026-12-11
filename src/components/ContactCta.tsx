import { ArrowRight } from 'lucide-react';
import './ContactCta.css';

const ContactCta = () => (
  <section className="contact-cta">
    <div className="container">
      <div className="contact-cta-inner">
        <div>
          <span className="section-eyebrow">Contact</span>
          <h2>Got a project or a role in mind?</h2>
        </div>
        <a href="/contact" className="btn btn-primary">
          <span>Get in touch</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </section>
);

export default ContactCta;
