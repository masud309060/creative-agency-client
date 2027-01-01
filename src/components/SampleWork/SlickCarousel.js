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

  const slideImg = {
    borderRadius: '10px',
    height: '300px',
    width: '100%',
    objectFit: 'cover',
    padding: '12px',
  };

  const slideData = [
    { src: carousel1, alt: 'Portfolio project 1' },
    { src: carousel2, alt: 'Portfolio project 2' },
    { src: carousel3, alt: 'Portfolio project 3' },
    { src: carousel4, alt: 'Portfolio project 4' },
    { src: carousel5, alt: 'Portfolio project 5' },
  ];

  return (
    <Slider {...settings}>
      {slideData.map((item, index) => (
        <div key={index}>
          <img src={item.src} alt={item.alt} style={slideImg} />
        </div>
      ))}
    </Slider>
  );
};

export default SlickCarousel;
