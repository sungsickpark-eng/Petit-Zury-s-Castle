import SectionTitle from "./SectionTitle";

const LIKES = [
  { emoji: "🧱", label: "마인크래프트" },
  { emoji: "🦖", label: "공룡" },
  { emoji: "🍜", label: "라면" },
  { emoji: "🎤", label: "아이돌" },
  { emoji: "🐱", label: "고양이" },
];

const DISLIKES = [
  { emoji: "📚", label: "공부" },
  { emoji: "⏰", label: "일찍 일어나기" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-4 py-16">
      <SectionTitle emoji="👤">자기소개</SectionTitle>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border-4 border-pink-light bg-white/80 p-6 shadow-md">
          <h3 className="font-display text-xl text-pink-deep">기본 정보</h3>
          <ul className="mt-4 space-y-2 text-lg">
            <li>🌸 이름: 주리 (닉네임: 쁘띠주리)</li>
            <li>🎂 나이: 12살 (초등학교 6학년)</li>
            <li>🏙️ 사는 곳: 서울</li>
            <li>🎯 장래희망: 광고기획자</li>
          </ul>
        </div>

        <div className="rounded-3xl border-4 border-green-light bg-white/80 p-6 shadow-md">
          <h3 className="font-display text-xl text-green-deep">
            좋아하는 것 💚
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {LIKES.map((like) => (
              <span
                key={like.label}
                className="rounded-full bg-pink-light px-4 py-2 text-base font-bold text-pink-deep"
              >
                {like.emoji} {like.label}
              </span>
            ))}
          </div>

          <h3 className="mt-6 font-display text-xl text-green-deep">
            싫어하는 것 🙅
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {DISLIKES.map((dislike) => (
              <span
                key={dislike.label}
                className="rounded-full bg-green-light px-4 py-2 text-base font-bold text-green-deep"
              >
                {dislike.emoji} {dislike.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
