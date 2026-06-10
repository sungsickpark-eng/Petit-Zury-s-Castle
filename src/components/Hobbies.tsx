import SectionTitle from "./SectionTitle";

const HOBBIES = [
  {
    emoji: "🧱",
    title: "마인크래프트 건축",
    desc: "내 마음대로 멋진 성과 집을 짓는 게 제일 재밌어!",
  },
  {
    emoji: "🎤",
    title: "아이돌 노래 & 춤",
    desc: "좋아하는 아이돌 노래를 듣고 안무를 따라 춰요!",
  },
  {
    emoji: "🐱",
    title: "고양이 영상 보기",
    desc: "귀여운 고양이 영상을 보면 기분이 좋아져요 😻",
  },
  {
    emoji: "🦖",
    title: "공룡 책 읽기",
    desc: "공룡 도감을 보면서 새로운 공룡을 알아가요!",
  },
];

export default function Hobbies() {
  return (
    <section
      id="hobby"
      className="mx-auto max-w-4xl px-4 py-16"
    >
      <SectionTitle emoji="🎮">취미 소개</SectionTitle>

      <div className="grid gap-4 sm:grid-cols-2">
        {HOBBIES.map((hobby) => (
          <div
            key={hobby.title}
            className="flex items-start gap-4 rounded-3xl bg-white/80 p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-4xl">{hobby.emoji}</span>
            <div>
              <h3 className="font-display text-lg text-pink-deep">
                {hobby.title}
              </h3>
              <p className="mt-1 text-base">{hobby.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
