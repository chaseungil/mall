// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const main = [
  "../images/visual01.jpeg",
  "../images/visual02.jpeg",
  "../images/visual03.jpeg",
  "../images/visual04.jpeg",
  "../images/visual05.jpeg",
];
const gi = [
  "../images/gi01.jpeg",
  "../images/gi02.jpeg",
  "../images/gi03.jpeg",
];
const nogi = [
  "../images/nogi01.jpeg",
  "../images/nogi02.jpeg",
  "../images/nogi03.jpeg",
];

function Visual({ category }) {
  let result =
    category == "main"
      ? main
      : category == "gi"
        ? gi
        : category == "nogi"
          ? nogi
          : result;

  return (
    <>
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={false}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {result.map((item, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={item} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}

export default Visual;
