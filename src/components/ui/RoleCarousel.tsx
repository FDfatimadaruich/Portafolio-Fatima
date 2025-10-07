"use client";

import { useRef, useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Mobile Developer",
  "Diseñadora UX/UI",
];

export const RoleCarousel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const scroll = () => {
      setOffset((prev) => (prev >= containerRef.current!.scrollWidth / 2 ? 0 : prev + 1));
    };
    const interval = setInterval(scroll, 20); 
    return () => clearInterval(interval);
  }, []);

  const loopedRoles = [...roles, ...roles, ...roles, ...roles]; 

  return (
    <div className="relative w-full py-6 flex justify-center ">
      <div className="w-[500px] overflow-hidden">
        <div
          ref={containerRef}
          className="flex gap-12 text-xl md:text-2xl text-blue-300 font-medium whitespace-nowrap"
          style={{
            transform: `translateX(-${offset}px)`,
            transition: "transform 0s linear",
          }}
        >
          {loopedRoles.map((role, i) => (
            <span key={`${role}-${i}`} className="min-w-max">
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
