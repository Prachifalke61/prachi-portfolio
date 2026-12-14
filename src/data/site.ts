export const nav = [
  { label: "About", to: "/about" },
  { label: "Research", to: "/speaking" },
  { label: "Education", to: "/courses" },
  { label: "Contact", to: "/contact" },
];

export const social = [
  { label: "LinkedIn", href: "https://linkedin.com/in/prachi-falke-29445b35b" },
  { label: "GitHub", href: "https://github.com/Prachifalke61" },
  { label: "Email", href: "mailto:falkeprachi61@gmail.com" },
];

export const pressLogos = [
  "Python",
  "PyTorch",
  "Scikit-learn",
  "LLM APIs",
  "SQL",
  "Java",
  "React",
];

export const achievements = [
  { number: "8.63", label: "CGPA in Master of Computer Applications" },
  { number: "1", label: "Published research paper (IJISRT, 2026)" },
  { number: "6", label: "End-to-end ML, NLP and engineering projects" },
  { number: "3", label: "LLM APIs worked with: OpenAI, Claude, Gemini" },
];

export const projects = [
  {
    title: "AI-Powered Resume Screening System",
    year: "2026",
    stack: "Python · NLP · Scikit-learn · SQLite · SQL",
    blurb:
      "An NLP application that compares resumes with job descriptions, extracts skills and keywords, and ranks candidates by similarity score. Results are stored in a SQLite schema for candidates, jobs and screening outcomes.",
  },
  {
    title: "D-Mart Sales Prediction",
    year: "2025–2026",
    stack: "Pandas · XGBoost · Random Forest · Seaborn",
    blurb:
      "A sales forecasting model with data cleaning, EDA and feature engineering (seasonality, promotions, holidays, categories). Compared Linear Regression, Decision Tree, Random Forest and XGBoost using RMSE, MAE, MSE and R².",
  },
  {
    title: "Durable Execution Engine",
    year: "2026",
    stack: "Java · SQLite · SQL · JUnit",
    blurb:
      "A fault-tolerant workflow engine that persists state so work resumes safely after failure. Uses SQL transactions for consistency and was built test-first.",
  },
  {
    title: "High-Throughput Fan-Out Engine",
    year: "2026",
    stack: "Java · Concurrency · Maven · JUnit",
    blurb:
      "A parallel task-processing backend built on ExecutorService and thread-safe structures, applying Strategy and Observer patterns with automated regression tests.",
  },
  {
    title: "UberStep — Workflow Ops Dashboard",
    year: "2026",
    stack: "React.js · Node.js · Express.js · SQLite",
    blurb:
      "A full stack dashboard with a React frontend and Express REST APIs that monitors the durable engine's workflows in real time.",
  },
  {
    title: "Portfolio Website",
    year: "2024",
    stack: "React.js · Firebase · GitHub Actions",
    blurb:
      "A full stack portfolio deployed on Firebase Hosting with a CI/CD pipeline that builds, tests and deploys on every push.",
  },
];

export const skillGroups = [
  {
    title: "Deep Learning & LLMs",
    items: "PyTorch, TensorFlow, Large Language Models, Prompt Engineering, OpenAI / Claude / Gemini APIs, RAG, LangChain, LlamaIndex",
  },
  {
    title: "Machine Learning",
    items: "Supervised & Unsupervised Learning, Scikit-learn, XGBoost, Random Forest, Feature Engineering, Model Evaluation (RMSE, MAE, MSE, R²), Explainable AI, Fairness Evaluation",
  },
  {
    title: "NLP",
    items: "Text Preprocessing, Keyword and Skill Extraction, Similarity Scoring, Ranking",
  },
  {
    title: "Programming",
    items: "Python (primary), Java (OOP, Collections, Multithreading), SQL",
  },
  {
    title: "Data Science",
    items: "Pandas, NumPy, Matplotlib, Seaborn, Power BI, EDA, Data Cleaning, Data Pipelines",
  },
  {
    title: "Engineering & Tools",
    items: "Git, GitHub, GitHub Actions (CI/CD), JUnit, TDD, Linux/Bash, REST APIs, Node.js, React.js, MySQL, SQLite, Firebase, Agile-Scrum",
  },
  {
    title: "Currently Learning",
    items: "Docker, AWS (CLI, Generative AI), MongoDB, RAG Pipelines",
  },
];

export const education = [
  {
    date: "2024 – 2026",
    title: "Master of Computer Applications (MCA)",
    location: "Alard School of Business Management, Pune",
    type: "CGPA 8.63",
  },
  {
    date: "2021 – 2024",
    title: "B.Sc. in Computer Science",
    location: "Dr. S. C. Gulhane Prerna College, Nagpur",
    type: "68%",
  },
  {
    date: "2021",
    title: "Higher Secondary Certificate (HSC)",
    location: "C. G. Wanjari College, Nagpur",
    type: "89%",
  },
];

export const certifications = [
  { title: "Artificial Intelligence Fundamentals", issuer: "IBM" },
  { title: "AWS Fundamentals of Generative AI", issuer: "AWS" },
  { title: "Planning a Generative AI Project", issuer: "AWS" },
  { title: "AWS Compute Services Overview", issuer: "AWS" },
  { title: "AWS CLI Getting Started", issuer: "AWS" },
  { title: "Python Programming", issuer: "Horizon Tech" },
  { title: "AI for Beginners", issuer: "HP LIFE" },
  { title: "Career Edge", issuer: "TCS iON" },
];

export const publication = {
  title: "Explainable AI-Based Resume Screening System to Reduce Hiring Bias",
  venue: "International Journal of Innovative Science and Research Technology (IJISRT), Vol. 11, Issue 2, Feb 2026",
  doi: "10.38124/ijisrt/26feb870",
  points: [
    "Designed and evaluated an Explainable AI system that uses machine learning to automate resume screening while surfacing transparent, human-readable decision rationale.",
    "Contributed a bias-detection methodology, an interpretability layer and fairness evaluation metrics for ethical hiring systems.",
  ],
};

export const focusAreas = [
  "Explainable & Fair AI",
  "Language Models & Reasoning",
  "Benchmarks & Evaluation",
  "Open-Source AI",
];
