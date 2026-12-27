import {
  aiml,
  dataanalytics,
  bi,
  Analytics,
  python,
  mysql,
  powerbi,
  tableau,
  databricks,
  dbt,
  aws,
  mongodb,
  docker,
  git,
  zappy,
  ghg,
  healthrisk,
  footballpredictor,
  liveability,
  neurovault,
  sentitrade,
  cognitive,
} from "../assets";


export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",       // for Experience
    title: "Work",
  },
  {
    id: "projects",   // for Works
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];


const services = [
  {
    title: "Data Analyst",
    icon: dataanalytics,
    glow: "magenta",
  },
  {
    title: "BI & Dashboards",
    icon: bi, 
    glow: "yellow",
  },
  {
    title: "Analytics Engineering",
    icon: Analytics, 
    glow: "cyan",
  },
  {
    title: "AI ML",
    icon: aiml,
    glow: "violet",
  },
];



const technologies = [
  // Row 1 — Core Data & Analytics
  {
    name: "Python",
    icon: python,
  },
  {
    name: "SQL",
    icon: mysql,
  },
  {
    name: "Power BI",
    icon: powerbi, 
  },
  {
    name: "Tableau",
    icon: tableau, 
  },
  {
    name: "Databricks",
    icon: databricks, 
  },

  // Row 2 — Engineering & Cloud
  {
    name: "dbt",
    icon: dbt, 
  },
  {
    name: "AWS",
    icon: aws, 
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Git",
    icon: git,
  },
];



const experiences = [
  {
    title: "Data Analyst Intern",
    company_name: "zappycareapp",
    icon: zappy,
    iconBg: "#E6DEDD",
    date: "May 2025 - Aug 2025",
    points: [
      "Automated reporting workflows in Python (Pandas, NumPy), cutting turnaround time by 30%. ",
      "Built Tableau and Power BI dashboards tracking 10k+ monthly transactions to flag claim anomalies.",
      "Optimized SQL queries (-40% runtime) and standardized multi-source Excel inputs. ",
    ],
  },

  {
    title: "AI Engineer (Freelance)",
    company_name: "CognitiveScore AI · Remote",
    icon: cognitive,
    iconBg: "#E6DEDD",
    date: "June 2026 – Aug 2026",
    points: [
      "Built a RAG-based LLM chatbot (LangChain, Python) that turns cognitive assessment data into personalized improvement recommendations. ",
      "Implemented 3 Python cognitive assessment games (memory, attention, pattern recognition), owning game logic from prototype to integration.",
      "Partnered with the founding team to translate product requirements into technical specs for AI features.",
    ],
  }

];


const projects = [

  {
    name: "Canadian GHG Analytics",
    description:
      "dbt & Databricks pipeline transforming 2005–2040 Canadian emissions into a star schema for Power BI target tracking.",                                         
    tags: [
      { name: "dbt", color: "green-text-gradient" },
      { name: "databricks", color: "blue-text-gradient" },
      { name: "powerbi", color: "pink-text-gradient" },
    ],
    image: ghg,
    source_code_link: "https://github.com/MaanasRao/canadian-ghg-analytics", 
  },

  {
    name: "SentiTrade",
    description:
      "An AI-powered trading assistant that analyzes market sentiment and various factors to generate concrete 'Buy' or 'Sell' signals for users.",
    tags: [
      { name: "McHacks 2026", color: "green-text-gradient" },
      { name: "python", color: "blue-text-gradient" },
      { name: "gumloop", color: "pink-text-gradient" },
    ],
    image: sentitrade, 
    source_code_link: "https://github.com/glauuucoma/mchacks2026", 
  },

  {
    name: "NeuroVault",
    description:
      "Voice-enabled memory assistant acting as a 'second brain' for patients, using semantic search to answer questions aloud.",
    tags: [
      { name: "DeltaHacks 2026", color: "green-text-gradient" },
      { name: "fastapi", color: "blue-text-gradient" },
      { name: "deepface", color: "pink-text-gradient" },
    ],
    image: neurovault, 
    source_code_link: "https://github.com/SoorajKM1/NeuroVault", 
    live_demo_link: "", 
  },
 
  {
    name: "Livability",
    description:
      "An urban analysis tool that evaluates street-level quality of life metrics using open data. Visualizes safety, convenience, and environment scores.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "reactjs", color: "green-text-gradient" },
      { name: "openstreetmap", color: "pink-text-gradient" },
    ],
    image: liveability,
    live_demo_link: "https://appetize.io/app/b_im3o2k77ututmdwx642ai57cmm",
    source_code_link: "https://github.com/MaanasRao/Liveability",
  },
  {
    name: "Football Predictor",
    description:
      "A match outcome prediction system leveraging machine learning models to forecast results based on recent form, stats, and team data.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "scikit-learn", color: "green-text-gradient" },
      { name: "pandas", color: "pink-text-gradient" },
    ],
    image: footballpredictor,
    source_code_link: "https://github.com/Saahil-Gupta/Football-Predictor-V1",
  },
  {
    name: "Health Risk Predictor",
    description:
      "A machine learning-based web app that predicts potential health risks using user-provided data. Built using HTML, CSS, JavaScript and Flask.",
    tags: [
      { name: "flask", color: "blue-text-gradient" },
      { name: "html", color: "green-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
    ],
    image: healthrisk,
    source_code_link: "https://github.com/MaanasRao/Health-Risk-Predictor",
    live_demo_link: "https://health-risk-predictor.onrender.com",
  },
];

export { services, technologies, experiences, projects };
