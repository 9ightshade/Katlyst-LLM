interface StatCardProps {
  number: string;
  label: string;
}

export default function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="text-center">
      <div
        className="
        text-3xl md:text-4xl font-bold mb-2
        bg-gradient-to-r from-purple-400 to-pink-400
        bg-clip-text text-transparent
      "
      >
        {number}
      </div>
      <div className="text-sm text-white/50">{label}</div>
    </div>
  );
}
