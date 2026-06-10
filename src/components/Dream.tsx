import SectionTitle from "./SectionTitle";

export default function Dream() {
  return (
    <section id="dream" className="mx-auto max-w-3xl px-4 py-16">
      <SectionTitle emoji="✨">나의 꿈</SectionTitle>

      <div className="rounded-3xl bg-gradient-to-br from-pink-light via-white to-green-light p-8 text-center shadow-md">
        <p className="text-5xl">📣</p>
        <h3 className="mt-4 font-display text-2xl text-pink-deep sm:text-3xl">
          장래희망: 광고기획자
        </h3>
        <p className="mt-4 text-lg">
          나는 사람들의 마음을 움직이는 멋진 광고를 만드는{" "}
          <span className="font-bold text-green-deep">광고기획자</span>가
          되고 싶어요! 아이돌 뮤직비디오처럼 멋지고 톡톡 튀는 아이디어로
          세상을 즐겁게 만들고 싶어요 🎬💡
        </p>
      </div>
    </section>
  );
}
