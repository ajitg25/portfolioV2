import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

    if (formRef.current) {
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
        (result) => {
          console.log(result.text);
          setIsSubmitting(false);
          setSubmitStatus('success');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setSubmitStatus('idle'), 5000);
        },
        (error) => {
          console.log(error.text);
          setIsSubmitting(false);
          setSubmitStatus('error');
          setTimeout(() => setSubmitStatus('idle'), 5000);
        }
      );
    }
  };

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/ajitg25' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/ajit-gupta25' },
    { name: 'X', url: 'https://x.com/unfiltered_ajit' },
    { name: 'Medium', url: 'https://medium.com/@ajitg131' },
    { name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/ajit_gupta' },
    { name: 'Email', url: 'mailto:ajitg131@gmail.com' },
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Get in touch</h1>
          <p className="section-description">
            Let's connect and discuss opportunities or collaborations
          </p>
        </header>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-block">
              <h3>Let's talk</h3>
              <p>
                I'm always open to discussing new projects, creative ideas, or opportunities to be
                part of your vision.
              </p>
            </div>

            <div className="info-block">
              <h3>Quick response</h3>
              <p>I typically respond within 24 hours. Looking forward to hearing from you!</p>
            </div>

            <div className="info-block">
              <h3>Elsewhere</h3>
              <ul className="social-list">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target={social.url.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form ref={formRef} className="contact-form bento-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Your message here..."
              />
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={15} />
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <div className="status-message success">
                Message sent. I'll get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="status-message error">
                Message not sent. Please try again or email directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
