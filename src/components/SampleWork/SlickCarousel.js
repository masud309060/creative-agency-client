import React from 'react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import carousel1 from '../../creative-agency-main/images/carousel-1.png';
import carousel2 from '../../creative-agency-main/images/carousel-2.png';
import carousel3 from '../../creative-agency-main/images/carousel-3.png';
import carousel4 from '../../creative-agency-main/images/carousel-4.png';
import carousel5 from '../../creative-agency-main/images/carousel-5.png';

const SlickCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const slideData = [
    { src: carousel1, title: 'Mobile Banking App', tag: 'Mobile UI / UX' },
    { src: carousel2, title: 'Travel Booking Platform', tag: 'Web Application' },
    { src: carousel3, title: 'Creative Studio Portal', tag: 'Brand & Web' },
    { src: carousel4, title: 'E-Commerce Storefront', tag: 'Full-Stack App' },
    { src: carousel5, title: 'SaaS Analytics Suite', tag: 'Product Design' },
  ];

  return (
    <Slider {...settings}>
      {slideData.map((item, index) => (
        <div key={index} className="px-2">
          <div className="portfolio-slide-card">
            <img
              src={item.src}
              alt={item.title}
              style={{
                borderRadius: '10px',
                height: '260px',
                width: '100%',
                objectFit: 'cover',
              }}
            />
            <div className="pt-3 px-1">
              <span className="portfolio-tag">{item.tag}</span>
              <h3 className="h6 text-white font-weight-bold mt-1 mb-0">{item.title}</h3>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default SlickCarousel;
