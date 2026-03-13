"use client";
import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";
import { fetchExplanation } from "@/lib/aiClient";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    if (!topic) return;
    setLoading(true);
    setExplanation("");
    try {
      const data = await fetchExplanation(topic);
      setExplanation(data.explanation);
    } catch (err) {
      alert("Error: Check your API Key or connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center p-8">
      <div className="max-w-md w-full mt-10 space-y-8">
        <h1 className="text-3xl font-bold text-center">KALNET AI Tutor</h1>
        <TopicInput topic={topic} setTopic={setTopic} onExplain={handleExplain} loading={loading} />
        {explanation && <ExplanationCard topic={topic} explanation={explanation} />}
      </div>
    </main>
  );
}
