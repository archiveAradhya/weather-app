import { useState } from 'react';
import { Bot, SendHorizonal } from 'lucide-react';
import { answerWeatherQuestion, getAssistantSuggestions } from '../utils/smartWeather.js';

const AssistantPanel = ({ weather }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(() => getAssistantSuggestions(weather)[0] ?? '');

  const ask = (nextQuestion) => {
    const resolvedQuestion = nextQuestion.trim();
    if (!resolvedQuestion) {
      return;
    }

    setQuestion(resolvedQuestion);
    setAnswer(answerWeatherQuestion(weather, resolvedQuestion));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    ask(question);
  };

  return (
    <section className="dashboard-card rounded-[2rem] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">AI Weather Assistant</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Plan smarter</h2>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
          <Bot className="h-5 w-5" />
        </span>
      </div>

      <div className="rounded-[1.5rem] bg-white/8 p-4 text-sm font-medium leading-6 text-white/64 ring-1 ring-white/10">
        {answer}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {['Should I carry umbrella?', 'Best time to go outside?', 'Is travel okay?'].map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => ask(prompt)}
            className="rounded-full bg-white/9 px-3 py-2 text-xs font-semibold text-white/62 ring-1 ring-white/10 transition hover:bg-white/16 hover:text-white"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2 rounded-full bg-white/8 p-2 ring-1 ring-white/10">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-white placeholder:text-white/38 focus:outline-none"
          placeholder="Ask about this forecast"
          aria-label="Ask weather assistant"
        />
        <button
          type="submit"
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-950 transition hover:bg-white/90"
          aria-label="Ask"
          title="Ask"
        >
          <SendHorizonal className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
};

export default AssistantPanel;
