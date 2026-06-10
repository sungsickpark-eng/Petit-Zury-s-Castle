import SectionTitle from "./SectionTitle";

export default function VisitorMessage() {
  return (
    <section id="message" className="mx-auto max-w-3xl px-4 py-16">
      <SectionTitle emoji="💌">방문자에게 하고 싶은 말</SectionTitle>

      <div className="rounded-3xl bg-white/80 p-8 text-center shadow-md">
        <p className="text-5xl">🐱💕</p>
        <p className="mt-4 text-lg leading-relaxed">
          내 홈페이지 성에 와줘서 정말 고마워요! 🏰<br />
          여기는 마인크래프트, 공룡, 고양이를 좋아하는{" "}
          <span className="font-display text-pink-deep">쁘띠주리</span>의
          공간이에요.
          <br />
          편하게 둘러보고, 방명록에 인사도 남겨주세요!
          <br />
          오늘도 좋은 하루 보내요, Have a sparkling day! ✨
        </p>
      </div>
    </section>
  );
}
