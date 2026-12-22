// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination } from "swiper/modules";
import { CardText } from "react-bootstrap";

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
  let result;
  if (category == "main") {
    result = main;
  } else if (category == "gi") {
    result = gi;
  } else if (category == "nogi") {
    result = nogi;
  }

  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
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
