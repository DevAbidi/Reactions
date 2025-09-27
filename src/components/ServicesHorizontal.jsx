// src/components/ServicesHorizontal.jsx
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import services from "../data/services";

gsap.registerPlugin(ScrollTrigger);

function ServicesHorizontal() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  // 🟢 useLayoutEffect is safer for GSAP
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;

      if (!wrapper || !track) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - wrapper.offsetWidth),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, wrapperRef); // scoped to wrapperRef

    // 🟢 Proper cleanup (kills only triggers inside ctx)
    return () => ctx.revert();
  }, [services]);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full h-screen bg-gray-100 flex items-center overflow-hidden"
    >
      <div ref={trackRef} className="flex space-x-6 px-10">
        {services.map((s) => (
          <div
            key={s.id}
            className="service-card w-[300px] h-[300px] bg-white shadow-lg rounded-xl p-6 flex flex-col justify-center items-center text-center"
          >
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-gray-600 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesHorizontal;
