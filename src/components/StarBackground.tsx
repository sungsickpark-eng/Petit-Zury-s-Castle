const STAR_COUNT = 60;

// 서버와 클라이언트가 항상 같은 결과를 만들도록 시드 기반으로 별 위치를 정해요.
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const STARS = Array.from({ length: STAR_COUNT }).map((_, i) => ({
  id: i,
  top: `${seededRandom(i * 1.1) * 100}%`,
  left: `${seededRandom(i * 2.7 + 3) * 100}%`,
  size: seededRandom(i * 3.3 + 7) * 3 + 1,
  duration: `${seededRandom(i * 4.4 + 11) * 3 + 2}s`,
  delay: `${seededRandom(i * 5.5 + 17) * 4}s`,
}));

export default function StarBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-pink-light via-white to-green-light">
      {STARS.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
