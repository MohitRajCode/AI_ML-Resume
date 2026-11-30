export const PERSONAL_INFO = {
  name: 'Mohit Raj',
  initials: 'MR',
  headline:
    'AI/ML Engineer & Full-Stack Developer | Building End-to-End ML Systems, RAG Pipelines & Production Web Apps',
  location: 'Patna, Bihar, India',
  email: 'Mohitraj.code@gmail.com',
  github: 'https://github.com/MohitRajCode',
  linkedin: 'https://www.linkedin.com/in/mohit-raj-coder/',
  huggingface: 'https://huggingface.co/MohitCoderCode',
  webPortfolio: 'https://web-developement-portfolio.vercel.app/',
  targetRoles: [
    'AI/ML Engineering Internships',
    'Applied AI Developer',
    'Data Science / MLOps Intern',
    'Full-Stack AI Engineer',
  ],
};

export const TECH_STACK = [
  {
    id: 'ml-dl',
    label: 'ML & Deep Learning',
    shortLabel: 'ML & DL',
    description:
      'Classical machine learning, tabular ensembling, computer vision, and deep neural architectures.',
    groups: [
      {
        title: 'Machine Learning & Data Science',
        items: [
          'Python',
          'Scikit-learn',
          'XGBoost',
          'LightGBM',
          'Ensemble Stacking',
          'Optuna',
          'SHAP',
          'K-Means',
          'DBSCAN',
          'Anomaly Detection',
          'PySpark',
        ],
      },
      {
        title: 'Deep Learning & Computer Vision',
        items: [
          'PyTorch',
          'TensorFlow',
          'Keras',
          'CNNs',
          'Transfer Learning',
          'YOLO',
          'OpenCV',
          'Stable Diffusion Fine-Tuning',
          'TensorBoard',
        ],
      },
    ],
  },
  {
    id: 'genai-rag',
    label: 'GenAI, LLMs & Agents',
    shortLabel: 'GenAI / RAG',
    description:
      'Retrieval-augmented generation, parameter-efficient fine-tuning, agentic workflows, and safety guardrails.',
    groups: [
      {
        title: 'NLP, LLMs, RAG & Agents',
        items: [
          'Hugging Face Transformers',
          'BERT Fine-Tuning',
          'PEFT (LoRA / QLoRA)',
          'LangChain',
          'LangGraph',
          'Autonomous Agents',
          'RAG Pipelines',
          'FAISS',
          'ChromaDB',
          'Pinecone',
          'Weaviate',
          'RAG Evaluation',
          'Prompt Engineering & Red-Teaming',
          'Guardrails',
        ],
      },
    ],
  },
  {
    id: 'mlops-cloud',
    label: 'MLOps & Cloud',
    shortLabel: 'MLOps',
    description:
      'Model serving, experiment tracking, containerized inference APIs, and automated ML CI/CD.',
    groups: [
      {
        title: 'MLOps, Inference & Deployment',
        items: [
          'FastAPI',
          'Streamlit',
          'Gradio',
          'Hugging Face Spaces',
          'Docker',
          'GitHub Actions (CI/CD for ML)',
          'MLflow',
          'Weights & Biases',
          'vLLM',
          'Ollama',
          'Prometheus',
          'Grafana',
        ],
      },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Web & DBs',
    shortLabel: 'Full-Stack',
    description:
      'Production-grade frontend interfaces, scalable APIs, and relational/NoSQL data layers.',
    groups: [
      {
        title: 'Full-Stack Web & Databases',
        items: [
          'React.js',
          'Redux',
          'Tailwind CSS',
          'JavaScript (ES6+)',
          'C++',
          'Node.js',
          'Express.js',
          'REST APIs',
          'Supabase',
          'MongoDB',
          'SQL',
          'Vercel',
          'Netlify',
          'Render',
        ],
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'aiml-mitra',
    title: 'AIML Mitra',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'Interactive AI/ML assistant deployed on Hugging Face Spaces that helps learners and developers explore concepts, debug workflows, and get structured technical guidance via an LLM-powered conversational pipeline.',
    tags: ['Hugging Face Spaces', 'Python', 'LLM / RAG', 'Gradio / Streamlit'],
    liveUrl: 'https://huggingface.co/spaces/MohitCoderCode/AIML_Mitra',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'End-to-end conversational AI application hosted on Hugging Face Spaces with structured prompt orchestration and context-aware response generation.',
      pipeline: [
        'User Query → Input Sanitization & Intent Framing',
        'Prompt Template + Context Injection (Domain-tuned system instructions)',
        'LLM Inference Engine → Streamed / Structured Response',
        'Interactive Web UI on Hugging Face Spaces',
      ],
      metrics: [
        { label: 'Deployment', value: 'HF Spaces' },
        { label: 'Domain', value: 'AI/ML Copilot' },
        { label: 'Interface', value: 'Real-time Chat' },
      ],
      highlights: [
        'Designed structured prompt templates tailored for AI/ML debugging and concept explanations.',
        'Packaged with reproducible Python dependencies for zero-friction cloud execution on Hugging Face Spaces.',
      ],
    },
  },
  {
    id: 'mental-health-check',
    title: 'Mental Health Check',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'End-to-end ML mental health prediction web app powered by a Scikit-learn model serialized with joblib, Pandas feature preprocessing, and a FastAPI + Uvicorn inference backend.',
    tags: ['Scikit-learn', 'FastAPI', 'Uvicorn', 'Pandas', 'joblib'],
    liveUrl: 'https://mental-health-check-mu.vercel.app/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'Full-stack machine learning application pairing a Vercel-hosted frontend with a FastAPI + Uvicorn REST API serving a trained Scikit-learn pipeline.',
      pipeline: [
        'User Assessment Inputs → JSON Payload to FastAPI Endpoint',
        'Pandas DataFrame Construction & Feature Preprocessing',
        'Scikit-learn Model Inference (Loaded via joblib)',
        'Risk Prediction & Confidence Response → React UI on Vercel',
      ],
      metrics: [
        { label: 'ML Stack', value: 'Scikit-learn' },
        { label: 'API Server', value: 'FastAPI + Uvicorn' },
        { label: 'Serialization', value: 'joblib + Pandas' },
      ],
      highlights: [
        'Decoupled ML inference API built with FastAPI and Uvicorn for low-latency predictions.',
        'Consistent feature alignment using Pandas preprocessing and joblib model artifacts.',
      ],
    },
  },
  {
    id: 'ai-gym-coaching',
    title: 'AI Gym Coaching',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'AI-powered fitness and workout coaching application built with Streamlit that delivers personalized training plans, exercise guidance, and adaptive routine recommendations.',
    tags: ['Streamlit', 'Python', 'AI Coaching', 'Prompt Engineering'],
    liveUrl: 'https://ai-gym-coaching.streamlit.app/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'Interactive Streamlit coaching assistant that takes user fitness goals, experience level, and constraints to generate structured workout splits and form cues.',
      pipeline: [
        'User Profile (Goals, Equipment, Level) → Structured Context',
        'AI Routine & Coaching Generator',
        'Split Breakdown, Rep Schemes & Form Cues',
        'Interactive Streamlit Dashboard',
      ],
      metrics: [
        { label: 'Runtime', value: 'Streamlit Cloud' },
        { label: 'Output', value: 'Custom Splits' },
        { label: 'Stack', value: 'Python + AI' },
      ],
      highlights: [
        'Translates unstructured fitness goals into structured weekly splits, progressive overload tips, and recovery guidance.',
        'Fast, stateful Streamlit interface for instant plan iteration.',
      ],
    },
  },
  {
    id: 'machine-whisper',
    title: 'Machine Whisper',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'Streamlit-based machine learning diagnostics and predictive modeling app turning operational feature inputs into real-time ML predictions and actionable insights.',
    tags: ['Streamlit', 'Python', 'Machine Learning', 'ML Pipeline'],
    liveUrl: 'https://machine-wishper.streamlit.app/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'End-to-end machine learning inference pipeline wrapped in a clean Streamlit UI for inputting features, running model predictions, and inspecting structured outputs.',
      pipeline: [
        'Feature Input / Upload → Preprocessing & Scaling',
        'Trained ML Model Inference',
        'Post-processing & Diagnostic Output Formatting',
        'Interactive Results & Visualization in Streamlit',
      ],
      metrics: [
        { label: 'Hosting', value: 'Streamlit' },
        { label: 'Type', value: 'ML Model' },
        { label: 'Pipeline', value: 'End-to-End' },
      ],
      highlights: [
        'Handles input validation and feature preprocessing seamlessly before running ML inference.',
        'Clean, single-screen Streamlit workflow built for rapid testing and demonstration.',
      ],
    },
  },
  {
    id: 'sentiment-analyzer',
    title: 'Sentiment Analyzer',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'Production-deployed NLP sentiment classification service hosted on Render, exposing real-time text polarity and confidence analysis through a lightweight web API.',
    tags: ['Render', 'NLP', 'Python', 'Scikit-learn / Transformers'],
    liveUrl: 'https://sentiment-analyzer-45t8.onrender.com/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'Containerized/web-service NLP pipeline performing text cleaning, tokenization/vectorization, and sentiment classification with live confidence output.',
      pipeline: [
        'Raw Text Input → Tokenization & Normalization',
        'Feature Extraction (TF-IDF / Transformer Embeddings)',
        'Classification Head → Polarity + Confidence Score',
        'Web Service Hosted on Render',
      ],
      metrics: [
        { label: 'Host', value: 'Render Cloud' },
        { label: 'Task', value: 'Text Polarity' },
        { label: 'Inference', value: 'Real-time' },
      ],
      highlights: [
        'Handles noisy user text with preprocessing before classification.',
        'Deployed as a live, publicly accessible web service on Render.',
      ],
    },
  },
  {
    id: 'bank-marketing-benchmark',
    title: 'Bank Marketing ML Benchmark',
    category: 'AI / ML & GenAI',
    featured: true,
    summary:
      'Systematic tabular ML benchmarking study comparing multiple classifiers with class-imbalance handling, hyperparameter tuning, and ROC-AUC / F1 evaluation on bank term-deposit prediction.',
    tags: ['Scikit-learn', 'XGBoost', 'LightGBM', 'Classification', 'Benchmarking'],
    liveUrl: null,
    githubUrl: 'https://github.com/MohitRajCode/Bank_Marketing_ML_Benchmark',
    architecture: {
      overview:
        'Reproducible ML experimentation pipeline benchmarking linear, bagging, and gradient-boosted models under stratified cross-validation.',
      pipeline: [
        'EDA & Leakage-Safe Feature Engineering (Encoding, Scaling)',
        'Class Imbalance Handling (Class Weights / Resampling)',
        'Multi-Model Benchmark (LogReg, RF, XGBoost, LightGBM)',
        'Evaluation via Stratified CV (ROC-AUC, PR-AUC, F1-Score)',
      ],
      metrics: [
        { label: 'Models', value: 'Multi-Family' },
        { label: 'Validation', value: 'Stratified CV' },
        { label: 'Metrics', value: 'ROC-AUC & F1' },
      ],
      highlights: [
        'Prevented data leakage using Scikit-learn Pipelines inside cross-validation folds.',
        'Compared Precision-Recall trade-offs alongside ROC-AUC for imbalanced target classes.',
      ],
    },
  },
  {
    id: 'codexa',
    title: 'Codexa – Developer Productivity SaaS',
    category: 'Full-Stack',
    featured: false,
    summary:
      'Developer productivity SaaS analyzing coding activity, focus patterns, and development streaks with a responsive React.js analytics dashboard and Supabase backend.',
    tags: ['React.js', 'Supabase', 'Tailwind CSS', 'Analytics'],
    liveUrl: 'https://codexa-rho-two.vercel.app/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'Full-stack SaaS web application combining a responsive React + Tailwind analytics frontend with Supabase authentication and PostgreSQL persistence.',
      pipeline: [
        'Authenticated Developer Session (Supabase Auth)',
        'Activity & Focus Streak Logging → PostgreSQL',
        'Aggregated Productivity Metrics & Trend Charts',
        'Deployed on Vercel with CI/CD',
      ],
      metrics: [
        { label: 'Backend', value: 'Supabase' },
        { label: 'Frontend', value: 'React + Tailwind' },
        { label: 'Host', value: 'Vercel' },
      ],
      highlights: [
        'Clean, high-contrast SaaS dashboard built for fast daily check-ins and streak tracking.',
        'Row-level data persistence backed by Supabase.',
      ],
    },
  },
  {
    id: 'invoice-ai',
    title: 'InvoiceAI – Automated Invoice Generation Tool',
    category: 'Full-Stack',
    featured: false,
    summary:
      'Automated invoice creation web app for freelancers and small businesses, streamlining repetitive manual data entry with instant calculation and exportable layouts.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Automation'],
    liveUrl: 'https://auto-ai-invoice.vercel.app/',
    githubUrl: 'https://github.com/MohitRajCode',
    architecture: {
      overview:
        'Client-side reactive invoice builder automating line-item totals, tax computation, and print-ready invoice formatting.',
      pipeline: [
        'Client & Line-Item Form State → Auto Tax/Subtotal Engine',
        'Live Document Preview Sync',
        'One-Click Print / PDF Export',
        'Deployed on Vercel',
      ],
      metrics: [
        { label: 'Workflow', value: 'Zero-Backend' },
        { label: 'Export', value: 'Print / PDF' },
        { label: 'Host', value: 'Vercel' },
      ],
      highlights: [
        'Eliminates manual spreadsheet math with instant reactive subtotal, tax, and discount calculation.',
        'Clean, print-ready invoice layout optimized for freelancers.',
      ],
    },
  },
];

export const EDUCATION_AND_ACHIEVEMENTS = [
  {
    id: 'masai-iitp',
    type: 'Training',
    title: 'Intensive AI/ML Engineering Track',
    organization: 'Masai × IIT Patna (IITP-AIML)',
    period: 'In Progress / Intensive Track',
    location: 'Patna / Remote',
    description:
      'Hands-on engineering program covering supervised & unsupervised ML, deep learning, NLP, LLM fine-tuning (LoRA/QLoRA), RAG pipelines, and production MLOps deployment.',
    highlights: ['Applied ML & DL', 'LLMs & RAG Systems', 'MLOps & Deployment'],
    link: null,
  },
  {
    id: 'hackarena',
    type: 'Hackathon',
    title: 'HackArena Hackathon — Masai × NoBroker',
    organization: 'Masai × NoBroker',
    period: 'Oct 25–26, 2025',
    location: '48-Hour National Hackathon',
    description:
      'Collaborated in a high-intensity 48-hour product & engineering sprint co-hosted by Masai and NoBroker, shipping a working end-to-end solution under tight deadlines.',
    highlights: ['Rapid Prototyping', 'Full-Stack Execution', 'Verified Certificate'],
    link: {
      label: 'View Certificate',
      url: 'https://drive.google.com/file/d/1KNDTgpw1F-tt8aK8YIby3aONNoQ_3brF/view?usp=sharing',
    },
  },
  {
    id: 'patliputra-bca',
    type: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Patliputra University',
    period: 'Expected 2027',
    location: 'Patna, Bihar, India',
    description:
      'Undergraduate degree focused on computer science fundamentals, data structures, algorithms, database management systems, and software engineering.',
    highlights: ['Computer Science', 'C++ & Python', 'DBMS & SQL'],
    link: null,
  },
];
