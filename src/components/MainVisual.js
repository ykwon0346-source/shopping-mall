import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import styled from 'styled-components';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const VisualSection = styled.section`
  height: 700px;
  position: relative;
  margin-bottom: 80px;

  .swiper {
    width: 100%;
    height: 100%;
  }

  .swiper-slide {
    background-position: center;
    background-size: cover;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3);
    }
  }

  .swiper-button-prev,
  .swiper-button-next {
    color: #fff;
    opacity: 0.7;
    transition: opacity 0.3s;

    &:hover {
      opacity: 1;
    }
  }

  .swiper-pagination-bullet {
    background: #fff;
    opacity: 0.5;
  }

  .swiper-pagination-bullet-active {
    opacity: 1;
  }
`;

const SlideContent = styled.div`
  text-align: center;
  color: #fff;
  position: relative;
  z-index: 10;
  max-width: 1000px;
  padding: 0 20px;

  h2 {
    font-size: 64px;
    margin-bottom: 20px;
    font-weight: 800;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  p {
    font-size: 28px;
    margin: 0;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  }
`;

const MainVisual = () => {
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
      title: '2024 S/S COLLECTION',
      desc: '새로운 시즌, 새로운 스타일을 만나보세요.'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
      title: 'BEST SELLERS',
      desc: '가장 사랑받는 아이템을 확인하세요.'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop',
      title: 'NEW ARRIVALS',
      desc: '매일 업데이트되는 신상품을 만나보세요.'
    }
  ];

  return (
    <VisualSection id="home">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect={'fade'}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {slides.map(slide => (
          <SwiperSlide key={slide.id} style={{ backgroundImage: `url(${slide.image})` }}>
            <SlideContent>
              <h2>{slide.title}</h2>
              <p>{slide.desc}</p>
            </SlideContent>
          </SwiperSlide>
        ))}
      </Swiper>
    </VisualSection>
  );
};

export default MainVisual;