// src/components/TestimonialSlider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Ali Khan",
    job: "Frontend Developer",
    content: "This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development.",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    job: "UI/UX Designer",
    content: "This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development.",
  },
  {
    id: 3,
    name: "Hassan Raza",
    job: "React Developer",
    content: "This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development.",
  },
  {
    id: 4,
    name: "Fatima Noor",
    job: "Product Manager",
    content: "This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development. This platform really helped me to improve my skills in web development.",
  },
];

function TestimonialSlider() {
  return (
    <div className=" container mx-auto py-10 ">
      <h2 className="text-2xl font-bold text-center  head_2">Testimonials</h2>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={30}
        slidesPerView={1} // show only one testimonial per page
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            <div className="bg-white shadow-md rounded-xl p-10 text-center">
              <p className="text-gray-700 italic mb-4 body_txt">"{t.content}"</p>
              <h3 className="text-lg font-semibold ">{t.name}</h3>
              <span className="text-sm text-gray-500   ">{t.job}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default TestimonialSlider;
