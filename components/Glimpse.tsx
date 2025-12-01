"use client";
import ourImage from "@/public/OurImage.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const Glimpse = () => {
  const photoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!photoRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: photoRef.current,
          start: "top 80%",
          end: "top 30%",
          toggleActions: "play none none reverse",
          scrub: false,
        },
      });

      tl.to(photoRef.current, {
        duration: 2,
        width: "100%",
        borderRadius: "0px",
        ease: "power2.inOut",
      });
    }, photoRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section>
      <p className="uppercase font-electrolize text-4xl font-semibold text-center mt-3">
        Glimpse of us...
      </p>
      <p className="text-center text-xs font-kanit">
        holding memories close to our hearts as we embark on this new journey
        together.
      </p>
      <div
        ref={photoRef}
        className="mx-auto overflow-hidden w-80 h-[95vh] rounded-3xl mt-2"
        style={{ maxWidth: "100%" }}
      >
        <Image
          src={ourImage}
          alt="Glimpse of us"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Glimpse;
