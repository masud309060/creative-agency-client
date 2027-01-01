import React from 'react';
import stack from '../../creative-agency-main/images/logos/slack.png';
import google from '../../creative-agency-main/images/logos/google.png';
import uber from '../../creative-agency-main/images/logos/uber.png';
import netflix from '../../creative-agency-main/images/logos/netflix.png';
import airBnv from '../../creative-agency-main/images/logos/airbnb.png';

const Brand = () => {
  const brands = [
    { src: stack, alt: 'Slack', height: 36, width: 140 },
    { src: google, alt: 'Google', height: 44, width: 129 },
    { src: uber, alt: 'Uber', height: 56, width: 99 },
    { src: netflix, alt: 'Netflix', height: 67, width: 120 },
    { src: airBnv, alt: 'Airbnb', height: 51, width: 161 },
  ];

  return (
    <section className="container py-4">
      <div className="row d-flex align-items-center justify-content-around my-4">
        {brands.map((brand) => (
          <div key={brand.alt} className="col-6 col-sm-4 col-md-2 my-3 text-center">
            <img
              src={brand.src}
              alt={brand.alt}
              style={{ maxWidth: '100%', height: 'auto', maxHeight: `${brand.height}px` }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brand;
