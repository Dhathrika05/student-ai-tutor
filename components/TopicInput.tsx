interface Props {
  topic: string;
  setTopic: (val: string) => void;
  onExplain: () => void;
  loading: boolean;
}

export default function TopicInput({ topic, setTopic, onExplain, loading }: Props) {
  return (
    <div className="w-full space-y-4">
      <input
        type="text"
        className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter a topic (e.g. Photosynthesis)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <button
        onClick={onExplain}
        disabled={loading}
        className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 disabled:bg-blue-300 transition-all flex justify-center items-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Generating explanation...</span>
          </>
        ) : (
          "Explain Topic"
        )}
      </button>
    </div>
  );
}