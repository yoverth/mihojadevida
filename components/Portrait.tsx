"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import leftPortrait from "../images/mifoto2.jpg";
import rightPortrait from "../images/mifotoringh.jpg";

interface PortraitProps {
  blend: number;
}

export default function Portrait({ blend }: PortraitProps) {
  const { lang } = useLanguage();
  const leftBoundary = Number((100 - blend).toFixed(2));
  const leftClip = `polygon(0 0, ${leftBoundary}% 0, ${leftBoundary}% 100%, 0 100%)`;
  const rightClip = `polygon(${leftBoundary}% 0, 100% 0, 100% 100%, ${leftBoundary}% 100%)`;

  const altText =
    lang === "es"
      ? {
          mobile: "Yoverth Preciado — Ingeniero de Software",
          left: "Yoverth Preciado — Perfil",
          right: "Yoverth Preciado — Frontal",
        }
      : {
          mobile: "Yoverth Preciado — Software Engineer",
          left: "Yoverth Preciado — Profile portrait",
          right: "Yoverth Preciado — Front portrait",
        };

  return (
    <div
      className="relative mx-auto w-full max-w-[260px] h-[340px] sm:max-w-none sm:w-[320px] sm:h-[440px] md:w-[340px] md:h-[470px] lg:w-[400px] lg:h-[540px] overflow-hidden rounded-2xl"
      style={{
        filter:
          "drop-shadow(0 25px 50px rgba(2, 6, 23, 0.7)) drop-shadow(0 12px 28px rgba(30, 41, 59, 0.5))",
      }}
    >
      {/* Mobile & touch view */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={rightPortrait}
          alt={altText.mobile}
          fill
          priority
          sizes="(max-width: 767px) 280px"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>

      {/* Desktop left layer */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{ clipPath: leftClip }}
      >
        <Image
          src={leftPortrait}
          alt={altText.left}
          fill
          priority
          sizes="(min-width: 768px) 420px"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>

      {/* Desktop right layer */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{ clipPath: rightClip }}
      >
        <Image
          src={rightPortrait}
          alt={altText.right}
          fill
          priority
          sizes="(min-width: 768px) 420px"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>
    </div>
  );
}
