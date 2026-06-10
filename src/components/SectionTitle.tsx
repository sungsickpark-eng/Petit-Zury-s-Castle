export default function SectionTitle({
  emoji,
  children,
}: {
  emoji: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className="mb-8 text-center font-display text-3xl text-pink-deep sm:text-4xl">
      <span className="mr-2">{emoji}</span>
      {children}
      <span className="ml-2">{emoji}</span>
    </h2>
  );
}
