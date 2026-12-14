'use client';
import { useEffect, useRef, useState } from 'react';

type Msg = { role: 'user' | 'bot'; text: string };

const KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['open', 'available', 'hiring', 'co-op', 'coop', 'internship', 'intern', 'opportunity', 'opportunities', 'looking', 'recruit', 'job', 'hire', 'full-time', 'full time', 'new grad', 'role', 'roles'],
    answer:
      "Yes — Alekhya recently graduated with an MS in Data Science and is looking for new grad full-time roles in data science and ML engineering. The quickest way to reach her is email (alekhyabulusu09@yahoo.com) or LinkedIn (linkedin.com/in/alekhyabulusu).",
  },
  {
    keywords: ['rag', 'langchain', 'retrieval', 'course companion', 'companion', 'ragas', 'tutor', 'qa system'],
    answer:
      "Alekhya has deep RAG experience. Her Course Companion is a full RAG QA system over course material using LangChain + Llama 3.1 — with semantic chunking, query classification, and 8 adaptive tutor personas. She evaluated it with RAGAS at 0.85 faithfulness and 0.82 answer relevance.",
  },
  {
    keywords: ['aurora', 'gaussian', 'gp', 'uncertainty', 'calibration', 'kernel', 'paper', 'papers', 'publication', 'publications', 'preprint', 'published'],
    answer:
      "AURORA is a region-aware Gaussian Process approximation she worked on: it uses uncertainty and data density to decide where to run exact GP inference and where cheap approximations will do. An audit found the original report's calibration gain came from a units bug, and once corrected AURORA underperforms the exact GP. Her corrected paper with Kameswara Sai Srikar Manda, \"Predictive Variance Decides: Region-Aware Gaussian Processes Should Adapt the Noise, Not the Approximation\", is headed to arXiv.",
  },
  {
    keywords: ['silent', 'silent failures', 'degradation', 'drift', 'monitoring', 'faiss', 'beir', 'embedding', 'detector', 'detectors'],
    answer:
      "Silent Failures is her DS5500 capstone with a team of four: a benchmark that breaks RAG retrieval on purpose (partial embedding upgrades, stale documents, chunking changes, query shift, config mismatches) and tests which label-free signals notice. Across 16 detectors and six held-out BEIR datasets, a top-score check caught stalled embedding upgrades at 0.91–0.97 AUROC, but no single check caught every failure. It ships a CLI for monitoring real retrieval logs.",
  },
  {
    keywords: ['boston', '311', 'mlops', 'crestlo', 'resilience', 'twin', 'storm', 'forecast', 'forecasting', 'airflow', 'neighborhood', 'neighborhoods'],
    answer:
      "Boston Resilience Twin is her MLOps team project: every evening it forecasts which of Boston's 24 neighborhoods will see a surge in storm-related 311 requests the next day and publishes it on a live map. It grades each forecast against real 311 reports, tracks fairness across richer and poorer neighborhoods, detects drift, and retrains automatically, running on Airflow, Cloud Run and Vertex AI with LightGBM.",
  },
  {
    keywords: ['salescope', 'sales', 'dashboard', 'walmart', 'analytics'],
    answer:
      "Salescope is an interactive Streamlit dashboard analyzing Walmart sales — 17+ attributes, customer segmentation across 1,000+ transactions, exploring $320K+ in revenue.",
  },
  {
    keywords: ['exercise', 'form', 'pose', 'squat', 'injury', 'mediapipe', 'fitness', 'workout'],
    answer:
      "Her Exercise Form Assessment project flags unsafe workout form. It processes squat videos with MediaPipe + Random Forest, hitting 88.7% accuracy on injury-risk prediction and surfacing form-error chains via association rule mining.",
  },
  {
    keywords: ['chatbot', 'speech', 'voice', 'conversational'],
    answer:
      "She built a from-scratch speech-to-speech chatbot: it listens to spoken input, processes it with NLP, and replies with synthesized speech for hands-free conversation.",
  },
  {
    keywords: ['heart', 'disease', 'logistic', 'clinical', 'medical'],
    answer:
      "Her Heart Disease Prediction model uses logistic regression on clinical attributes to flag risk early, reaching 84% accuracy.",
  },
  {
    keywords: ['project', 'projects', 'work', 'built', 'portfolio', 'made'],
    answer:
      "Alekhya has 10 featured projects across ML, NLP, MLOps, and analytics — highlights: Silent Failures (RAG retrieval monitoring), Boston Resilience Twin (MLOps forecasting), Course Companion (RAG QA), Salescope (analytics dashboard), Exercise Form Assessment (88.7% accuracy), and a speech-to-speech chatbot. Ask me about any one of them!",
  },
  {
    keywords: ['skill', 'skills', 'tech', 'stack', 'language', 'languages', 'tool', 'tools', 'python', 'know', 'technology', 'technologies'],
    answer:
      "Her core stack: Python, SQL, R, CUDA; PyTorch, TensorFlow, scikit-learn, XGBoost; LangChain, LangGraph, LlamaIndex, RAG, Hugging Face, LoRA and vLLM for NLP/AI engineering; PostgreSQL, MongoDB, and vector DBs (Pinecone, ChromaDB, Weaviate); plus full-stack React + TypeScript, FastAPI, Flask, and Streamlit for shipping.",
  },
  {
    keywords: ['education', 'school', 'university', 'northeastern', 'degree', 'gpa', 'study', 'master', 'masters', 'graduate', 'grad'],
    answer:
      "Alekhya recently completed her MS in Data Science at Northeastern University, Boston (GPA 3.55, Dec 2026), after a BS in Data Science (GPA 9.39/10). Coursework: ML & Pattern Recognition, LLMs, Deep Learning, and Data Mining.",
  },
  {
    keywords: ['experience', 'ipserlab', 'ipser', 'internship', 'current', 'now', 'unp', 'clinician', 'discharge', 'research', 'work history', 'background', 'teaching', 'ta', 'da5030'],
    answer:
      "Most recently Alekhya was a Graduate Teaching Assistant at Northeastern for DA5030: Intro to Machine Learning & Data Mining (Sept–Dec 2026), leading R-based ML sessions, holding office hours, and grading projects. Before that she was an AI/ML Engineer Intern at IpserLab (June–Aug 2026), where she built an OCR pipeline that extracts grocery items from receipts for automated inventory & expiry tracking, a meal-recommendation system over available ingredients and dietary goals, and a full-stack React + TypeScript / FastAPI app with real-time ML. Earlier she was a Data Science Research Intern at UNP (2021–22), reaching 83% accuracy on a clinical discharge model.",
  },
  {
    keywords: ['contact', 'email', 'reach', 'linkedin', 'github', 'connect', 'get in touch', 'phone', 'message'],
    answer:
      "Reach Alekhya at alekhyabulusu09@yahoo.com, on LinkedIn (linkedin.com/in/alekhyabulusu), or GitHub (github.com/alekhyabulusu). She'd love to hear from you!",
  },
  {
    keywords: ['resume', 'cv'],
    answer:
      "Her resume is linked at the top of the page via the “View Resume” button — or just email her at alekhyabulusu09@yahoo.com.",
  },
  {
    keywords: ['who', 'about her', 'herself', 'tell me about', 'bio'],
    answer:
      "Alekhya Bulusu is a Data Scientist & ML Engineer doing her MS at Northeastern. She specializes in RAG architectures, NLP, and scalable ML pipelines — building everything from Gaussian Process frameworks to LLM-powered apps.",
  },
  {
    keywords: ['hello', 'hey there', 'hi there', 'greetings'],
    answer:
      "Hi! I'm Alekhya's assistant. Ask me about her projects, skills, experience — or whether she's open to full-time roles.",
  },
  {
    keywords: ['thank', 'thanks', 'thx'],
    answer: 'Anytime! Reach her directly at alekhyabulusu09@yahoo.com.',
  },
];

const FALLBACK =
  "Good question! I can tell you about Alekhya's projects (AURORA, Course Companion, Salescope…), her skills, education, experience, or how to get in touch. Try one of the suggestions below.";

const SUGGESTIONS = [
  'Is she open to full-time roles?',
  'Tell me about AURORA',
  "What's her RAG experience?",
  "What's her tech stack?",
  'How do I contact her?',
];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function answerFor(q: string): string {
  const s = ` ${q.toLowerCase()} `;
  let best = { score: 0, answer: FALLBACK };
  for (const e of KB) {
    let score = 0;
    for (const k of e.keywords) {
      const hit = k.includes(' ')
        ? s.includes(k)
        : new RegExp(`\\b${escapeRe(k)}\\b`).test(s);
      if (hit) score += k.length;
    }
    if (score > best.score) best = { score, answer: e.answer };
  }
  return best.answer;
}

function ChatIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z" />
    </svg>
  );
}

export default function AskAlekhya() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'bot',
      text: "Hi! I'm Alekhya's assistant. Ask me about her projects, skills, experience — or whether she's open to full-time roles.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { role: 'user', text: q }]);
    setInput('');
    setTyping(true);
    const ans = answerFor(q);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: 'bot', text: ans }]);
    }, 650);
  };

  return (
    <>
      <button
        className={`aa-fab${open ? ' open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close assistant' : "Ask Alekhya's assistant"}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>
      {open && (
        <div className="aa-panel" role="dialog" aria-label="Ask Alekhya assistant">
          <div className="aa-head">
            <div className="aa-avatar">AB</div>
            <div>
              <p className="aa-title">Ask Alekhya</p>
              <p className="aa-sub">
                <span className="aa-dot" /> AI assistant · usually instant
              </p>
            </div>
          </div>
          <div className="aa-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`aa-msg aa-${m.role}`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="aa-msg aa-bot aa-typing">
                <span />
                <span />
                <span />
              </div>
            )}
            {messages.length <= 1 && !typing && (
              <div className="aa-suggest">
                {SUGGESTIONS.map((s) => (
                  <button key={s} className="aa-chip" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="aa-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              className="aa-input"
              placeholder="Ask about her work…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Message"
            />
            <button type="submit" className="aa-send" aria-label="Send message">
              <SendIcon />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
