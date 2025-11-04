import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, EffectCreative, EffectFade, FreeMode, Grid, History, Keyboard, Mousewheel, Navigation, Pagination, Parallax, Scrollbar, Thumbs, Virtual, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

type Settings = {
  spaceBetween?: number;
  loop?: boolean;
  pagination?: { 
    clickable: boolean;
    type?: 'bullets' | 'fraction' | 'progressbar' | 'custom';
    dynamicBullets?: boolean;
  };
  scrollbar?: { 
    draggable: boolean; 
    hide?: boolean;
  };
  direction: 'horizontal' | 'vertical';
  slidesPerView: 'auto' | number;
  navigation?: boolean;
  autoplay?: {
    delay: number;
    disableOnInteraction: boolean;
  };
  onAutoplayTimeLeft?: (swiper: any, timeLeft: number, progress: number) => void;
  breakpoints?: {
    [key: number]: {
      slidesPerView: number;
      spaceBetween: number;
    };
  };
  zoom?: boolean;
  virtual?: boolean;
  watchSlidesProgress?: boolean;
  rewind?: boolean;
  centeredSlides?: boolean;
  mousewheel?: boolean;
  cssMode?: boolean;
  freeMode?: boolean;
  parallax?: boolean;
  history?: boolean;
  grid?: {
    rows: number;
    fill: 'row' | 'column';
  };
  grabCursor?: boolean;
  slidesPerGroupSkip?: number;
  slidesPerGroup?: number;
  effect?: 'slide' | 'fade' | 'cube' | 'coverflow' | 'flip' | 'creative';
  creativeEffect?: {
    prev?: {
      shadow: boolean;
      translate: [number, number, number];
      rotate: [number, number, number];
      scale: number;
    };
    next?: {
      shadow: boolean;
      translate: [number, number, number];
      rotate: [number, number, number];
      scale: number;
    };
  };
  keyboard?: {
    enabled: boolean;
    onlyInViewport: boolean;
  };
  lazy?: boolean;
}

type SliderProps = {
  children: React.ReactNode;
  settings?: Settings;
};

const Slider: React.FC<SliderProps> = ({ children, settings }) => {

  return (
    <Swiper
      {...settings}
      modules={[
        Autoplay, 
        Navigation, 
        Pagination, 
        Mousewheel, 
        Scrollbar, 
        A11y, 
        Thumbs, 
        FreeMode, 
        Parallax, 
        History, 
        Zoom, 
        Virtual, 
        Keyboard, 
        Grid, 
        EffectFade, 
        EffectCreative 
      ]} className="swiper"
    >{children}</Swiper>
  )
}

export default Slider