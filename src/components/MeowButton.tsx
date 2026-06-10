"use client";

const MEOWS = ["야옹~ 🐱", "냐옹! 😻", "그르릉~ 🐈", "냥냥냥 🐾"];

function playMeow() {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new AudioCtx();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.connect(gain);
  gain.connect(ctx.destination);

  const now = ctx.currentTime;

  // "냐~옹" 처럼 음이 올라갔다가 내려가는 고양이 울음 소리
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.linearRampToValueAtTime(720, now + 0.15);
  osc.frequency.linearRampToValueAtTime(260, now + 0.45);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.25, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

  osc.start(now);
  osc.stop(now + 0.5);
}

export default function MeowButton() {
  return (
    <button
      onClick={(event) => {
        playMeow();
        const target = event.currentTarget;
        const bubble = document.createElement("span");
        bubble.textContent = MEOWS[Math.floor(Math.random() * MEOWS.length)];
        bubble.className =
          "pointer-events-none absolute -top-10 right-0 whitespace-nowrap rounded-full bg-white px-3 py-1 font-display text-pink-deep shadow-md float-bob";
        target.appendChild(bubble);
        setTimeout(() => bubble.remove(), 1200);
      }}
      className="btn-pop fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-pink text-3xl shadow-lg shadow-pink-deep/30 ring-4 ring-white transition hover:scale-110"
      aria-label="고양이 소리 듣기"
    >
      🐱
    </button>
  );
}
