// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
function Visual() {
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
          <img src="../images/visual01.jpeg" />
          <h2>GRIP & FLOW</h2>
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/visual02.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/visual03.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/visual04.jpeg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="../images/visual05.jpeg" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}

export default Visual;
