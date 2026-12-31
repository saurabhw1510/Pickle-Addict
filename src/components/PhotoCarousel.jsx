import { useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import "swiper/css";

export default function PhotoCarousel({ photos, label, className = "" }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`photo-carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <Swiper
        modules={[A11y, Autoplay]}
        loop={!reducedMotion}
        speed={650}
        autoplay={
          reducedMotion ? false : { delay: 3000, disableOnInteraction: false }
        }
        a11y={{ enabled: true }}
      >
        {photos.map((photo) => (
          <SwiperSlide key={photo.src}>
            <div className={`photo-carousel-frame ${photo.className || ""}`}>
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes={photo.sizes || "(max-width: 767px) 100vw, 50vw"}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
