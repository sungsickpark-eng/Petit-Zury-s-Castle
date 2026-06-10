export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[90vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center"
    >
      <div className="float-bob flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-pink to-green text-6xl shadow-xl ring-4 ring-white sm:h-40 sm:w-40">
        🐱
      </div>

      <h1 className="font-display text-5xl text-pink-deep drop-shadow-sm sm:text-7xl">
        쁘띠주리
      </h1>
      <p className="font-display text-lg text-green-deep sm:text-2xl">
        Petit Zury&apos;s Castle 🏰✨
      </p>

      <p className="max-w-md text-base text-foreground sm:text-lg">
        안녕! 여기는 <span className="text-pink-deep">쁘띠주리</span>의 멋진
        성이야 🏰 마인크래프트, 공룡, 고양이를 사랑하는 12살 주리의 공간에
        놀러 와줘서 고마워!
      </p>

      {/* 인스타그램 느낌의 통계 카드 */}
      <div className="flex gap-4 rounded-3xl bg-white/70 px-6 py-4 shadow-md backdrop-blur sm:gap-10">
        <div className="flex flex-col items-center">
          <span className="font-display text-xl text-pink-deep sm:text-2xl">
            12
          </span>
          <span className="text-sm">살 🎂</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-display text-xl text-pink-deep sm:text-2xl">
            서울
          </span>
          <span className="text-sm">사는 곳 🏙️</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-display text-xl text-pink-deep sm:text-2xl">
            ∞
          </span>
          <span className="text-sm">고양이 사랑 😻</span>
        </div>
      </div>

      <a
        href="#about"
        className="btn-pop mt-4 rounded-full bg-green px-8 py-3 font-display text-lg text-white shadow-md transition hover:bg-green-deep"
      >
        더 알아보기 ⬇️
      </a>
    </section>
  );
}
