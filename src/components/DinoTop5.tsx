import SectionTitle from "./SectionTitle";

const DINOS = [
  {
    rank: 1,
    emoji: "🦖",
    name: "티라노사우루스",
    desc: "최고로 멋진 왕 중의 왕! 이빨이 진짜 멋있어",
  },
  {
    rank: 2,
    emoji: "🦕",
    name: "브라키오사우루스",
    desc: "목이 길어서 키가 엄청 커요! 순둥순둥한 매력",
  },
  {
    rank: 3,
    emoji: "🦅",
    name: "프테라노돈",
    desc: "하늘을 나는 공룡, 보기만 해도 시원해요",
  },
  {
    rank: 4,
    emoji: "🛡️",
    name: "트리케라톱스",
    desc: "뿔이 세 개나 있어서 너무 멋져 보여요",
  },
  {
    rank: 5,
    emoji: "🌊",
    name: "모사사우루스",
    desc: "바다의 무서운 지배자! 그래도 멋있어서 좋아",
  },
];

const MEDALS = ["🥇", "🥈", "🥉", "🏅", "🏅"];

export default function DinoTop5() {
  return (
    <section id="dino" className="mx-auto max-w-3xl px-4 py-16">
      <SectionTitle emoji="🦖">내가 좋아하는 공룡 TOP 5</SectionTitle>

      <ol className="space-y-4">
        {DINOS.map((dino) => (
          <li
            key={dino.rank}
            className="flex items-center gap-4 rounded-3xl bg-white/80 p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-5"
          >
            <span className="text-3xl sm:text-4xl">{MEDALS[dino.rank - 1]}</span>
            <span className="text-4xl sm:text-5xl">{dino.emoji}</span>
            <div>
              <h3 className="font-display text-lg text-pink-deep sm:text-xl">
                {dino.rank}위. {dino.name}
              </h3>
              <p className="text-base">{dino.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
