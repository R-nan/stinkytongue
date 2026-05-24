// ModalSlideshow.tsx

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./ModalSlideshow.css";

type Props = {
  images: string[];
  initialSlide?: number;
  onClose: () => void;
};

export default function ModalSlideshow({
  images,
  initialSlide = 0,
  onClose,
}: Props) {
  return (
    <div className="modal-slideshow">
      <button className="modal-slideshow-close" onClick={onClose}>
        ✕
      </button>

      <Swiper
        modules={[Navigation, Pagination, Keyboard]}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        initialSlide={initialSlide}
        className="modal-slideshow-swiper"
      >
        {images.map((image) => (
          <SwiperSlide key={image}>
            <div className="modal-slideshow-slide">
              <img src={image} alt="" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
