import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faCode,
  faHeadset,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons';
import './AboutProcess.css';

const AboutProcess = () => {
  const highlights = [
    {
      icon: faLayerGroup,
      title: 'Pixel-Perfect UI/UX',
      desc: 'Human-centered interfaces designed for clarity, accessibility, and conversion.',
    },
    {
      icon: faCode,
      title: 'Clean, Scalable Code',
      desc: 'Modern full-stack architecture built for speed, SEO, and long-term maintainability.',
    },
    {
      icon: faBolt,
      title: 'Fast Turnaround',
      desc: 'Agile weekly sprints with transparent milestones from kickoff to launch.',
    },
    {
      icon: faHeadset,
      title: 'Dedicated Support',
      desc: 'Ongoing post-launch maintenance, performance tuning, and priority updates.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Discovery & Scope',
      desc: 'We align on your business goals, target audience, and technical requirements.',
    },
    {
      step: '02',
      title: 'Wireframe & Design',
      desc: 'Interactive prototypes and brand-consistent visual systems ready for review.',
    },
    {
      step: '03',
      title: 'Build & Integrate',
      desc: 'Full-stack frontend and API implementation with automated quality checks.',
    },
    {
      step: '04',
      title: 'Launch & Scale',
      desc: 'Production deployment, analytics setup, and continuous optimization.',
    },
  ];

  return (
    <section className="about-process-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-heading">
            Why Brands Choose <span>Creative Agency</span>
          </h2>
          <p className="text-muted mx-auto section-subtext">
            We combine strategic product thinking with senior design and engineering execution.
          </p>
        </div>

        <div className="row mb-5">
          {highlights.map((item) => (
            <div key={item.title} className="col-sm-6 col-lg-3 mb-4">
              <div className="feature-tile h-100">
                <div className="feature-icon-wrap mb-3" aria-hidden="true">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h3 className="h5 font-weight-bold">{item.title}</h3>
                <p className="text-muted small mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="process-banner">
          <div className="text-center mb-4">
            <h3 className="h4 font-weight-bold text-dark">
              Our 4-Step <span style={{ color: '#7AB259' }}>Workflow</span>
            </h3>
          </div>
          <div className="row">
            {steps.map((item) => (
              <div key={item.step} className="col-sm-6 col-lg-3 mb-3 mb-lg-0">
                <div className="process-step-card h-100">
                  <span className="process-step-num">{item.step}</span>
                  <h4 className="h6 font-weight-bold mt-2">{item.title}</h4>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProcess;

