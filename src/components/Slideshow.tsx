import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Slideshow.css";
import { getGallery } from "@/assets/galleries";

type Props = {
  imageFolder: string;
};

export default function Slideshow({ imageFolder }: Props) {
  const images = getGallery(imageFolder);

  return (
    <>
      <Swiper
        navigation={true}
        pagination={true}
        modules={[Navigation, Pagination]}
        className="slideshow"
      >
        {images.map((src, i) => (
          <SwiperSlide>
            <img key={i} src={src as string} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
