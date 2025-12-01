"use client";
import logo from "@/public/logo.svg";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const Navbar = () => {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Achievements", link: "/achievements" },
    { name: "Gallery", link: "/gallery" },
    { name: "Contact", link: "/contact" },
  ];
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.set(nav, { yPercent: 0, opacity: 1 });

    let lastY = window.scrollY;
    const threshold = () => window.innerHeight * 0.1;
    let hidden = false;

    const hide = () => {
      if (hidden) return;
      hidden = true;
      gsap.to(nav, {
        yPercent: -150,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const show = () => {
      if (!hidden) return;
      hidden = false;
      gsap.to(nav, {
        yPercent: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY && y > threshold()) {
        hide();
      } else {
        show();
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <header ref={navRef} className="fixed top-0 left-0 w-full z-50 text-white">
      <nav className="w-full md:w-3/5 mx-auto px-4 py-2 md:rounded-xl flex items-center justify-between backdrop-blur-md border mt-2 bg-black/60 border-white/20">
        {/* logo */}
        <div className="flex items-center justify-center">
          <Image src={logo} alt="Logo" width={45} height={45} />
          <p className="text-3xl font-electrolize ml-2 font-semibold">D-98</p>
        </div>
        {/* nav items */}
        <ul className="flex items-center justify-center gap-4 text-sm">
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={`${item.link}`}
              className="uppercase font-kanit relative group overflow-hidden"
            >
              {item.name}
              <span className="absolute bottom-0 h-px bg-white w-full left-1/2 -translate-x-[150%] group-hover:-translate-x-1/2 duration-200 opacity-0 group-hover:opacity-80"></span>
            </Link>
          ))}
        </ul>
      </nav>
    </header>
  );
};
export default Navbar;
