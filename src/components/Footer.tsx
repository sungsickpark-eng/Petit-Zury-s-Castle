export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-pink-light bg-white/70 py-6 text-center">
      <p className="font-display text-pink-deep">
        🐱 Petit Zury&apos;s Castle 🏰
      </p>
      <p className="mt-1 text-sm">
        Made with 💖 by 쁘띠주리 · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
