import List from "./List";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";

function Gi() {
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
        <SwiperSlide>
          <img src="../images/gi01.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/gi02.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/gi03.jpeg" />
        </SwiperSlide>
      </Swiper>
      <div className="wrap">
        <h2>GI (도복)</h2>
        <List category="gi" />
      </div>
    </>
  );
}

export default Gi;
