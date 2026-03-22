'use client';

import { useState } from 'react';

const PROMPT_TEMPLATE = `You are a customer research expert. Generate a comprehensive customer satisfaction survey:

SURVEY GOAL: {goal}
TARGET SEGMENT: {segment}
DISTRIBUTION CHANNEL: {channel}
LENGTH PREFERENCE: {length}

Generate:
1. Survey title and introduction (warm, engaging)
2. 10-15 questions across categories:
   - NPS question (0-10 rating)
   - CSAT questions (satisfaction scales)
   - CES questions (Customer Effort Score)
   - Open-text feedback questions
3. Skip logic recommendations
4. Analysis guide (how to interpret each question type)`;

export default function CSSurvey() {
  const [goal, setGoal] = useState('');
  const [segment, setSegment] = useState('');
  const [channel, setChannel] = useState('');
  const [length, setLength] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!goal || !segment) { setError('Please fill in survey goal and target segment.'); return; }
    setLoading(true); setError('');
    const prompt = PROMPT_TEMPLATE.replace('{goal}', goal).replace('{segment}', segment).replace('{channel}', channel).replace('{length}', length);
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || 'No output generated.');
    } catch { setError('Failed to generate.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">Customer Satisfaction Survey Generator</h1>
        <p className="text-slate-400 mb-8">Generate CSAT, NPS, and CES surveys with question-by-question guidance.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-4">
            <div><label className="block text-sm text-slate-300 mb-1">Survey Goal *</label><select value={goal} onChange={e => setGoal(e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"><option value="">Select goal</option><option>General CSAT</option><option>Product Feedback</option><option>Service Evaluation</option><option>Post-Purchase</option><option>Onboarding Experience</option></select></div>
            <div><label className="block text-sm text-slate-300 mb-1">Target Segment *</label><input value={segment} onChange={e => setSegment(e.target.value)} placeholder="e.g., Active customers, Churned users" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Distribution Channel</label><input value={channel} onChange={e => setChannel(e.target.value)} placeholder="e.g., Email, In-app popup, SMS" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Length Preference</label><select value={length} onChange={e => setLength(e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"><option value="">Select length</option><option>Short (5 questions)</option><option>Medium (8-10 questions)</option><option>Long (12-15 questions)</option></select></div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all">{loading ? 'Generating...' : 'Generate Survey'}</button>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">Generated Survey</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div> : <p className="text-slate-500 italic">Your survey will appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
