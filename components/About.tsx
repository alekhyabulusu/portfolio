import SectionHeader from './SectionHeader';
import FadeIn from './FadeIn';
import CountUp from './CountUp';
import { Target, FlaskConical, Cpu } from './icons';

const stats = [
  { num: '10+', lbl: 'Technical projects' },
  { num: '2', lbl: 'Data Science degrees' },
  { num: '3.55', lbl: 'Graduate GPA' },
];

const expertise = [
  'Machine Learning & Deep Learning',
  'Generative AI & LLMs',
  'Natural Language Processing',
  'RAG & Agentic AI',
  'MLOps & Model Monitoring',
  'Data Analytics & Visualization',
  'Statistical Analysis',
  'Data Engineering & ETL Pipelines',
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHeader index="01" label="Introduction" title="About Me" />
        <div className="bento">
          <FadeIn className="about-card b-bg">
            <h3>
              <Target size={18} /> Background
            </h3>
            <p>
              I&apos;m a data scientist and a recent MS in Data Science graduate from Northeastern,
              where I was also a Graduate TA for Intro to Machine Learning &amp; Data Mining. Before
              that, I earned a BS in Data Science in Hyderabad.
            </p>
            <p>
              I build ML systems end to end, from RAG and LLM applications to pipelines that monitor
              and retrain models in production, and I check results as carefully as I build them.
              I&apos;m looking for new grad full-time roles in data science and ML engineering.
            </p>
          </FadeIn>
          <FadeIn className="about-card b-focus">
            <h3>
              <FlaskConical size={18} /> Current Focus
            </h3>
            <p>
              I&apos;m building{' '}
              <a href="https://github.com/alekhyabulusu/Silent-RAG-Failures" target="_blank" rel="noopener noreferrer">
                Silent-RAG-Failures
              </a>
              , which detects RAG retrieval degradation without relevance labels, and{' '}
              <a href="https://github.com/alekhyabulusu/boston-resilience-twin" target="_blank" rel="noopener noreferrer">
                Boston Resilience Twin
              </a>
              , an MLOps pipeline that forecasts storm-driven 311 demand and checks its fairness
              across neighborhoods.
            </p>
            <p>
              Before that, I was an AI/ML Engineer Intern at IpserLab, building OCR pipelines and a
              React + FastAPI app. Lately I&apos;m also exploring game engineering, alongside agentic
              AI and MLOps.
            </p>
          </FadeIn>
          <FadeIn className="about-card b-expertise">
            <h3>
              <Cpu size={18} /> Areas of Expertise
            </h3>
            <div className="expertise-tags">
              {expertise.map((e) => (
                <span key={e}>{e}</span>
              ))}
            </div>
          </FadeIn>
          <div className="b-stats">
            {stats.map((s) => (
              <FadeIn key={s.lbl} className="about-card b-stat">
                <CountUp value={s.num} className="num" />
                <span className="lbl">{s.lbl}</span>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
