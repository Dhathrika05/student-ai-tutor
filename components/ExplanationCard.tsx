export default function ExplanationCard({ topic, explanation }: { topic: string; explanation: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-600 animate-in fade-in slide-in-from-bottom-2">
      <h2 className="text-sm font-bold text-blue-600 uppercase mb-2">{topic}</h2>
      <p className="text-slate-700 leading-relaxed">{explanation}</p>
    </div>
  );
}