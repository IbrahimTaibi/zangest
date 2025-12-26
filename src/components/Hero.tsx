"use client";

import Image from "next/image";

export default function Hero() {
  const heroClipPath = `polygon(
    0% 0%,
    100% 0%,
    100% 65%,
    62% 75%,
    60% 85%,
    0% 100%
  )`;

  return (
    <>
      <style jsx>{`
        @media (min-width: 1024px) {
          .hero-section-desktop {
            clip-path: ${heroClipPath};
          }
        }
      `}</style>

      {/* Mobile Hero (visible on small/medium screens) */}
      <div className="lg:hidden relative w-full min-h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-black" />

        {/* Leona character */}
        <div className="absolute inset-0">
          <Image
            src="/assets/leona.png"
            alt="Leona"
            fill
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Gradient overlay from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

        {/* Content at bottom */}
        <div className="relative z-10 min-h-screen flex flex-col justify-end px-6 pb-12 pt-20">
          {/* Decorative line */}
          <div className="w-16 h-1 bg-gradient-to-r from-[#CC4D00] to-[#F28401] mb-6 rounded-full" />

          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            FROM <span className="text-[#FE9B24]">PLAYER</span>
            <br />
            TO <span className="text-[#FE9B24]">CHAMPION</span>
          </h1>

          <p className="text-gray-300 text-base mb-8 max-w-[90%]">
            Join epic tournaments and prove your dominance in the ultimate esports battleground.
          </p>

          {/* Buttons stacked */}
          <div className="flex flex-col gap-3 w-full">
            <button className="w-full py-4 bg-gradient-to-r from-[#CC4D00] to-[#F28401] text-white font-semibold rounded-xl hover:scale-[1.02] transition-transform text-base">
              Join Tournament
            </button>
            <button className="w-full py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-base">
              Create Team
            </button>
          </div>

          {/* Stats row */}
          <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#FE9B24]">500+</p>
              <p className="text-xs text-gray-400">Tournaments</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#FE9B24]">10K+</p>
              <p className="text-xs text-gray-400">Players</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#FE9B24]">$50K</p>
              <p className="text-xs text-gray-400">Prize Pool</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Hero (visible on large screens) */}
      <div className="hidden lg:block relative w-full mt-[-70px]">
        <div className="hero-container relative w-full h-[70vh]">
          <section
            className="hero-section-desktop relative w-full h-full bg-cover bg-center bg-no-repeat z-[1] overflow-hidden"
            style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/85" />

            {/* Leona character */}
            <Image
              src="/assets/leona.png"
              alt="Leona"
              width={800}
              height={800}
              className="absolute top-[70px] right-4 xl:right-10 2xl:right-20 h-[calc(100%-70px)] w-auto object-contain object-bottom pointer-events-none z-0"
            />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 h-full flex items-center justify-start">
              <div className="flex flex-col items-start text-left max-w-[600px]">
                <h1 className="text-5xl font-bold text-white leading-tight mb-6">
                  FROM <span className="text-[#FE9B24]">PLAYER</span> TO
                  <br />
                  <span className="text-[#FE9B24]">CHAMPION</span>, THIS IS
                  <br />
                  YOUR <span className="text-[#FE9B24]">MOMENT</span>.
                </h1>
                <p className="text-lg text-white font-light max-w-[80%] mb-8">
                  Gather your squad, join epic tournaments, and prove your dominance in the ultimate esports battleground
                </p>
                <div className="flex gap-4">
                  <button className="px-8 py-3 bg-gradient-to-r from-[#CC4D00] to-[#F28401] text-white font-semibold rounded-full hover:scale-105 transition-transform">
                    Join our tournaments
                  </button>
                  <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:scale-105 transition-transform">
                    Create your team
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
