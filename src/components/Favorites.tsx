import SectionTitle from "./SectionTitle";

const BLOCKS = [
  { emoji: "🟩", name: "잔디 블록", color: "bg-green" },
  { emoji: "💎", name: "다이아몬드 블록", color: "bg-cyan-200" },
  { emoji: "💚", name: "에메랄드 블록", color: "bg-green-deep" },
  { emoji: "🩷", name: "분홍 양모", color: "bg-pink" },
  { emoji: "⬜", name: "눈 블록", color: "bg-white border-2 border-pink-light" },
  { emoji: "🐟", name: "대구 (고양이 간식용 ㅎㅎ)", color: "bg-green-light" },
];

export default function Favorites() {
  return (
    <section id="favorites" className="mx-auto max-w-4xl px-4 py-16">
      <SectionTitle emoji="🧱">좋아하는 마인크래프트 블록</SectionTitle>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {BLOCKS.map((block) => (
          <div
            key={block.name}
            className="flex flex-col items-center gap-3 rounded-3xl bg-white/80 p-5 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-xl text-3xl shadow-inner ${block.color}`}
            >
              {block.emoji}
            </div>
            <p className="font-display text-base text-foreground">
              {block.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
