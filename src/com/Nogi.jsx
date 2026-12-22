import List from "./List";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";

function Nogi() {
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
          <img src="../images/nogi01.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/nogi02.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/nogi03.jpeg" />
        </SwiperSlide>
      </Swiper>
      <div className="wrap">
        <h2>NOGI (래쉬가드)</h2>
        <List category="nogi" />
      </div>
    </>
  );
}

export default Nogi;
