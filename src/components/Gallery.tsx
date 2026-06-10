import SectionTitle from "./SectionTitle";

const PHOTOS = [
  { emoji: "🧱", gradient: "from-green to-green-light", caption: "내가 만든 마인크래프트 성" },
  { emoji: "😻", gradient: "from-pink to-pink-light", caption: "오늘의 고양이 짤" },
  { emoji: "🎤", gradient: "from-pink-deep to-pink", caption: "최애 아이돌 무대 직캠" },
  { emoji: "🦖", gradient: "from-green-deep to-green", caption: "박물관에서 본 공룡뼈" },
  { emoji: "🍜", gradient: "from-pink-light to-white", caption: "오늘 점심 라면 인증" },
  { emoji: "✨", gradient: "from-green-light to-pink-light", caption: "별이 반짝이는 우리집 옥상" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-4xl px-4 py-16">
      <SectionTitle emoji="📸">갤러리</SectionTitle>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PHOTOS.map((photo) => (
          <div
            key={photo.caption}
            className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${photo.gradient} shadow-md`}
          >
            <div className="flex h-full w-full items-center justify-center text-5xl transition group-hover:scale-110 sm:text-6xl">
              {photo.emoji}
            </div>
            <p className="absolute inset-x-0 bottom-0 bg-white/70 p-2 text-center text-xs font-bold text-foreground sm:text-sm">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
