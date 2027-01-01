import React from 'react';
import './FAQ.css';

const FAQ = () => {
  const faqs = [
    {
      q: 'How long does a typical website or web app project take?',
      a: 'Starter landing pages typically take 1–2 weeks, while full-stack Growth web applications take 3–6 weeks depending on scope and integrations.',
    },
    {
      q: 'How do I track my project progress after placing an order?',
      a: 'Once you sign in and place an order, you can view real-time status updates (Pending, On going, Done) anytime from your Service List dashboard.',
    },
    {
      q: 'Do you provide revisions and post-launch support?',
      a: 'Yes. Every package includes dedicated revision rounds during design and development, plus post-launch support to ensure everything runs smoothly.',
    },
    {
      q: 'Can we request custom features or a tailored enterprise scope?',
      a: 'Absolutely. Reach out via the contact form below or choose the Enterprise tier, and we will prepare a custom roadmap and quote.',
    },
  ];

  return (
    <section id="faq" className="faq-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-heading">
            Frequently Asked <span>Questions</span>
          </h2>
          <p className="text-muted mx-auto section-subtext">
            Everything you need to know about working with our team.
          </p>
        </div>

        <div className="faq-accordion mx-auto">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item mb-3">
              <summary className="faq-summary">{item.q}</summary>
              <p className="faq-answer mb-0">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

