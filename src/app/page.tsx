"use client";

import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import ExperienceEducation from "../components/ExperienceEducation";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  useEffect(() => {
    // Scroll Animation Observer
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".animate-on-scroll").forEach((element) => {
      observer.observe(element);
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeBtn = document.getElementById("mobile-menu-close");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    function toggleMenu() {
      mobileMenu?.classList.toggle("hidden");
      mobileMenu?.classList.toggle("flex");
      document.body.classList.toggle("overflow-hidden");
    }

    mobileBtn?.addEventListener("click", toggleMenu);
    closeBtn?.addEventListener("click", toggleMenu);

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (!mobileMenu?.classList.contains("hidden")) {
          toggleMenu();
        }
      });
    });

    // Navbar styling on scroll
    const handleScroll = () => {
      const nav = document.getElementById("navbar");
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add("shadow-md");
          nav.classList.replace("bg-surface/80", "bg-surface/95");
        } else {
          nav.classList.remove("shadow-md");
          nav.classList.replace("bg-surface/95", "bg-surface/80");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Magnetic Button Effect
    const magneticElements = document.querySelectorAll(".magnetic-wrap");

    magneticElements.forEach((elem) => {
      const btn = elem.querySelector("a") as HTMLElement;
      if (!btn) return;

      const mouseMoveHandler = (e: any) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const dx = ((x - cx) / cx) * 15;
        const dy = ((y - cy) / cy) * 15;

        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      };

      const mouseLeaveHandler = () => {
        btn.style.transform = "translate(0px, 0px)";
        btn.style.transition = "transform 0.3s ease-out";
      };

      const mouseEnterHandler = () => {
        btn.style.transition = "none";
      };

      elem.addEventListener("mousemove", mouseMoveHandler);
      elem.addEventListener("mouseleave", mouseLeaveHandler);
      elem.addEventListener("mouseenter", mouseEnterHandler);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#0B0B0B]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] rounded-full bg-secondary/20 blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] rounded-full bg-tertiary/20 blur-[120px] animate-blob animation-delay-4000"></div>
      </div>

      <Navbar />

      <main className="pt-24 md:pt-32">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
