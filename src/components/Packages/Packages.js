import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import './Packages.css';

const Packages = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$499',
      period: 'per project',
      desc: 'Ideal for landing pages, personal brands, and early-stage MVPs.',
      featured: false,
      features: [
        'Custom responsive UI design',
        'Up to 5 pages or sections',
        'Contact form & basic SEO',
        '2 rounds of revisions',
      ],
    },
    {
      name: 'Growth',
      price: '$1,299',
      period: 'per project',
      desc: 'Best for growing businesses needing a full-stack web application.',
      featured: true,
      features: [
        'Complete UI/UX & brand system',
        'Full-stack React + Node/MongoDB',
        'Authentication & admin dashboard',
        'Priority support & 30-day warranty',
      ],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored scope',
      desc: 'Dedicated product squad for complex platforms and ongoing scaling.',
      featured: false,
      features: [
        'Multi-platform web & mobile apps',
        'Custom APIs & cloud architecture',
        'Performance & accessibility audits',
        'Dedicated Slack & weekly sprints',
      ],
    },
  ];

  return (
    <section id="packages" className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-heading">
            Flexible <span>Packages</span>
          </h2>
          <p className="text-muted mx-auto section-subtext">
            Transparent pricing designed to match your stage and project goals.
          </p>
        </div>

        <div className="row align-items-stretch">
          {plans.map((plan) => (
            <div key={plan.name} className="col-md-4 mb-4">
              <div className={`package-card h-100 d-flex flex-column ${plan.featured ? 'featured' : ''}`}>
                {plan.featured && <span className="package-badge">Most Popular</span>}
                <h3 className="h4 font-weight-bold">{plan.name}</h3>
                <div className="my-3">
                  <span className="package-price">{plan.price}</span>
                  <span className="text-muted small ml-2">{plan.period}</span>
                </div>
                <p className="text-muted small mb-4">{plan.desc}</p>
                <ul className="list-unstyled mb-4 flex-grow-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="mb-2 d-flex align-items-start small">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="mr-2 mt-1 flex-shrink-0"
                        style={{ color: '#7AB259' }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/order"
                  className={`btn btn-block font-weight-bold ${
                    plan.featured ? 'btn-package-featured' : 'btn-package-default'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;

