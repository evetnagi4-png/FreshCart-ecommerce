"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

const swiperOptions = {
  spaceBetween: 50,
  slidesPerView: 1,
  pagination: {
    clickable: true,
    bulletClass: "swiper-pagination-bullet size-3",
    bulletActiveClass: "swiper-pagination-bullet-active !bg-red-900",
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  modules: [Pagination, Autoplay],
};

const images = [
  {
    path: "/images/slider-image-1.jpeg",
    label: "Slider 1",
  },
  {
    path: "/images/slider-image-2.jpeg",
    label: "Slider 2",
  },
  {
    path: "/images/slider-image-3.jpeg",
    label: "Slider 3",
  },
];

export default function MainSlider() {
  return (
    <div className="mb-20">
      <Swiper {...swiperOptions}>
        {images.map((item, index) => (
          <SwiperSlide className="bg-amber-200" key={index}>
            <Image
              src={item.path}
              alt={item.label}
              width={1920}
              height={300}
              className="w-full h-[550px] object-cover"
              priority={true}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
