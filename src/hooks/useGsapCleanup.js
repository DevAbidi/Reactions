// src/hooks/useGsapCleanup.js
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useGsapCleanup() {
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);
}
