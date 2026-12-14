'use client';
import { useState } from 'react';
import Image from 'next/image';
import FadeIn from './FadeIn';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, ChevronDown } from './icons';

const categories = [
  'Machine Learning',
  'Generative AI & NLP',
  'MLOps',
  'Research',
  'Data Analytics',
] as const;

type Category = (typeof categories)[number];

type Project = {
  title: string;
  summary: string;
  description: string;
  categories: Category[];
  tags: string[];
  image: string;
  imageAlt: string;
  link: string;
  flagship?: boolean;
  metric?: { value: string; label: string };
};

const projects: Project[] = [
  {
    title: 'Silent Failures',
    summary: 'A benchmark for detecting RAG retrieval degradation without relevance labels.',
    description:
      'A benchmark that breaks RAG retrieval on purpose, from partial embedding upgrades to stale documents, and tests which label-free signals catch the damage. Across 16 detectors on six held-out BEIR datasets, a top-score check caught stalled upgrades at 0.91–0.97 AUROC, but no single check caught every failure.',
    categories: ['Research', 'Generative AI & NLP', 'MLOps'],
    tags: ['RAG', 'FAISS', 'Drift Detection'],
    image: '/projects/silent-rag-failures.jpg',
    imageAlt: 'Silent Failures replay of detectors reacting to a stalled embedding upgrade',
    link: 'https://github.com/alekhyabulusu/Silent-RAG-Failures',
    flagship: true,
    metric: { value: '0.91–0.97', label: 'AUROC catching stalled embedding upgrades' },
  },
  {
    title: 'Boston Resilience Twin',
    summary:
      'An MLOps system that forecasts storm-driven 311 surges nightly, with fairness checks and automatic retraining.',
    description:
      "An MLOps system that forecasts each evening which of Boston's 24 neighborhoods will see a surge in storm-related 311 requests the next day, published on a live map. It grades every forecast against real 311 reports, tracks fairness across richer and poorer neighborhoods, detects drift, and retrains automatically, promoting a new model only if it beats the champion.",
    categories: ['MLOps', 'Machine Learning'],
    tags: ['Airflow', 'LightGBM', 'GCP'],
    image: '/projects/boston-resilience-twin.jpg',
    imageAlt: 'Boston Resilience Twin forecast map of surge chances by neighborhood',
    link: 'https://github.com/alekhyabulusu/boston-resilience-twin',
    flagship: true,
    metric: { value: '24', label: 'Neighborhoods forecast every evening on a live map' },
  },
  {
    title: 'AURORA',
    summary:
      'Region-aware Gaussian Process approximation. An audit corrected its headline result; the follow-up study is under Publications.',
    description:
      'A region-aware Gaussian Process approximation method that identifies high-importance regions through uncertainty and density analysis, applying exact GP inference there and cheap approximations elsewhere. An audit later found its calibration gain came from a units bug; the corrected study, Predictive Variance Decides, is listed under Publications.',
    categories: ['Research', 'Machine Learning'],
    tags: ['Gaussian Processes', 'SciPy', 'Python'],
    image: '/projects/aurora-gp.jpg',
    imageAlt: 'Gaussian Process fit with its uncertainty band and high-uncertainty regions highlighted',
    link: 'https://github.com/alekhyabulusu/Aurora-GP',
    flagship: true,
  },
  {
    title: 'Course Companion',
    summary: 'A RAG question-answering assistant over course material, with eight adaptive tutor personas.',
    description:
      'A RAG system that enables question answering over uploaded course material with semantic chunking, similarity search and smart query classification. Implemented 8 adaptive tutor personas via prompt engineering and evaluated system reliability using RAGAS, achieving 0.85 faithfulness and 0.82 answer relevance.',
    categories: ['Generative AI & NLP'],
    tags: ['LangChain', 'Llama 3.1', 'RAGAS'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/course%20companion.png',
    imageAlt: 'Course Companion',
    link: 'https://github.com/alekhyabulusu/Course-companion',
    flagship: true,
    metric: { value: '0.85', label: 'RAGAS faithfulness' },
  },
  {
    title: 'Exercise Form Assessment',
    summary: 'Pose estimation and injury-risk prediction from squat videos.',
    description:
      'Solves the problem of identifying unsafe exercise form in unsupervised workout settings. Built an end-to-end pipeline processing squat videos achieving 88.7% accuracy on injury risk prediction. Discovered form error chains via association rule mining.',
    categories: ['Machine Learning'],
    tags: ['MediaPipe', 'Random Forest', 'PCA', 'SciPy'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/pose_detection.png',
    imageAlt: 'Exercise Form Assessment',
    link: 'https://github.com/alekhyabulusu/Pose-Extraction-and-Injury-Analytics',
  },
  {
    title: 'Salescope',
    summary:
      'An interactive Streamlit dashboard analyzing Walmart sales across branches, with customer segmentation over 1,000+ transactions.',
    description:
      'Comprehensive statistical analysis of Walmart sales data with an interactive Streamlit dashboard for visualization and exploration. Analyzed 17+ attributes across retail data. Customer segmentation on 1,000+ transactions with the dashboard exploring $320K+ revenue.',
    categories: ['Data Analytics'],
    tags: ['Streamlit', 'Pandas', 'Python'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/salescope.png',
    imageAlt: 'Salescope',
    link: 'https://github.com/alekhyabulusu/Salescope',
    flagship: true,
    metric: { value: '$320K+', label: 'Revenue explored across multi-city branches' },
  },
  {
    title: 'Jail Mortality Analysis',
    summary: 'Statistical study of demographic disparities in 7,000+ jail death records.',
    description:
      'Analyzed 7,000+ individual jail death records merged with facility-level data across 12 years to uncover demographic disparities. Built logistic regression models and computed ADP-adjusted mortality rates across all 50 states.',
    categories: ['Data Analytics'],
    tags: ['R', 'ggplot2', 'tidyverse', 'dplyr'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/jail_mortality.png',
    imageAlt: 'Jail Mortality Analysis',
    link: 'https://github.com/alekhyabulusu/Jail-mortality-analysis',
  },
  {
    title: 'Speech-to-Speech Chatbot',
    summary: 'A voice-based conversational assistant built from scratch.',
    description:
      'A voice-based conversational AI built from scratch that listens to spoken input, processes it using NLP, and responds with synthesized speech. This project implements an end-to-end speech-to-speech chatbot that enables hands-free conversational interaction.',
    categories: ['Generative AI & NLP'],
    tags: ['NLP', 'NLTK', 'TensorFlow', 'PyTorch'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/chatbot.png',
    imageAlt: 'Speech-to-Speech Chatbot',
    link: 'https://github.com/alekhyabulusu/chatbot',
  },
  {
    title: 'Heart Disease Prediction',
    summary: 'Predicting heart disease risk from clinical attributes.',
    description:
      'A machine learning model to predict the likelihood of heart disease in patients based on clinical health attributes, enabling early detection and preventive care. Data was analysed using Logistic Regression and the model achieved 84% accuracy.',
    categories: ['Machine Learning'],
    tags: ['Logistic Regression', 'scikit-learn', 'Seaborn'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/heart_disease_prediction.png',
    imageAlt: 'Heart Disease Prediction',
    link: 'https://github.com/alekhyabulusu/heart-disease-prediction',
  },
  {
    title: 'N-gram Language Model',
    summary: 'Probabilistic language modelling and text generation.',
    description:
      'Built an N-gram language model supporting unigram through 5-gram configurations, with next-word prediction via probability sampling and custom corpus training. Deployed an interactive Streamlit interface enabling real-time text generation.',
    categories: ['Generative AI & NLP'],
    tags: ['Python', 'NLTK', 'Streamlit', 'NLP'],
    image: 'https://uploads.onecompiler.io/4498vsmkh/44rq5azx7/n-gram.png',
    imageAlt: 'N-gram Language Model',
    link: 'https://github.com/alekhyabulusu/n-gram',
  },
];

function FlagshipCard({ project }: { project: Project }) {
  return (
    <FadeIn className="flagship-card">
      <div className="flagship-image">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="flagship-body">
        <p className="project-category">{project.categories[0]}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.summary}</p>
        {project.metric && (
          <div className="project-metric">
            <span className="metric-value">{project.metric.value}</span>
            <span className="metric-label">{project.metric.label}</span>
          </div>
        )}
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
        <a href={project.link} className="flagship-link" target="_blank" rel="noopener noreferrer">
          View project <ArrowUpRight size={15} />
        </a>
      </div>
    </FadeIn>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn className={`project-row${open ? ' open' : ''}`}>
      <button className="project-row-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="project-thumb">
          <Image src={project.image} alt="" fill sizes="64px" style={{ objectFit: 'cover' }} />
        </span>
        <span className="project-row-text">
          <span className="project-row-title">{project.title}</span>
          <span className="project-row-summary">{project.summary}</span>
        </span>
        <ChevronDown size={18} className="project-row-chevron" />
      </button>
      {open && (
        <div className="project-row-body">
          <div className="project-row-image">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <p className="project-desc">{project.description}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
          <a href={project.link} className="flagship-link" target="_blank" rel="noopener noreferrer">
            View on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </FadeIn>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter));
  const flagship = visible.filter((p) => p.flagship);
  const more = visible.filter((p) => !p.flagship);

  return (
    <section id="projects">
      <div className="container">
        <SectionHeader index="03" label="Portfolio" title="Featured Projects" />
        <div className="projects-intro">
          <p>From research and experimentation to end-to-end intelligent systems.</p>
          <span>{projects.length} projects</span>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {(['All', ...categories] as const).map((c) => (
            <button
              key={c}
              className={`project-filter${filter === c ? ' active' : ''}`}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
            >
              {c}
            </button>
          ))}
        </div>

        {flagship.length > 0 && (
          <>
            <p className="projects-group-label">Flagship projects</p>
            <div className="flagship-grid">
              {flagship.map((p) => (
                <FlagshipCard key={p.title} project={p} />
              ))}
            </div>
          </>
        )}

        {more.length > 0 && (
          <>
            <p className="projects-group-label">More projects</p>
            <div className="project-rows">
              {more.map((p) => (
                <ProjectRow key={p.title} project={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
