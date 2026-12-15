import { Autoplay, Navigation } from "swiper/modules";

export const portfolioSliderProps = {
  modules: [Navigation, Autoplay],
  slidesPerView: 1,
  loop: true,
  spaceBetween: 30,
  speed: 1000,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: "#portfolio .my__nav .next",
    prevEl: "#portfolio .my__nav .prev",
  },
  breakpoints: {
    480: {
      slidesPerView: 2,
    },
    1400: {
      slidesPerView: 3,
    },
  },
};
