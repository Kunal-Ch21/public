export type ProjectStatus = "online" | "offline" | "under development";

export interface Project {
  id: "task" | "onix";
  name: string;
  description: string;
  type: string[];
  status: ProjectStatus;
  visitLink: string;
}

// NOTE: the "Portfolio Website" card has been removed on purpose.
export const projects: Project[] = [
  {
    id: "onix",
    name: "O(n)ix Studio",
    description:
      "A desktop code editor for learning how algorithms behave. Write code, check its time complexity, and follow it step by step. Download the app from its website, then work offline.",
    type: ["Desktop app", "Developer tools"],
    status: "online",
    visitLink: "https://onix-learners.vercel.app/",
  },
  {
    id: "task",
    name: "Task Board",
    description:
      "I built this to keep track of what needs doing. Move tasks between columns, add tags and colors, and get finished work out of the way. It works on your phone, too.",
    type: ["Web app", "Productivity"],
    status: "online",
    visitLink: "https://taskboard-kcstudio.vercel.app/",
  },
];

export const projectTypes = [...new Set(projects.flatMap((p) => p.type))];

/** Ideas I want to build next (shown as "planned", not as finished projects). */
export const labIdeas = [
  {
    code: "LAB-01",
    title: "Digit Classifier",
    blurb: "A small CNN trained on MNIST, running live in the browser as you draw.",
    tags: ["Computer Vision", "CNN"],
    progress: 25,
  },
  {
    code: "LAB-02",
    title: "Sentiment Analyzer",
    blurb: "Classic NLP pipeline: TF-IDF + logistic regression, then a transformer comparison.",
    tags: ["NLP", "scikit-learn"],
    progress: 10,
  },
  {
    code: "LAB-03",
    title: "Price Predictor",
    blurb: "Regression on a real dataset with feature engineering and honest evaluation.",
    tags: ["Regression", "Pandas"],
    progress: 40,
  },
];

export interface Skill {
  name: string;
  description: string;
  percentage: number;
  color: string;
  group: "core" | "ml";
}

export const skills: Skill[] = [
  {
    name: "Python",
    description: "The language I reach for first when I want to try an idea or train a model.",
    percentage: 75,
    color: "#4de8ff",
    group: "core",
  },
  {
    name: "HTML & CSS",
    description: "Where I spend time getting layouts, colors, and the smaller details right.",
    percentage: 90,
    color: "#ff7a4d",
    group: "core",
  },
  {
    name: "JavaScript",
    description: "Learning how to make pages respond to clicks, inputs, and everything in between.",
    percentage: 20,
    color: "#f7df1e",
    group: "core",
  },
  {
    name: "C / C++",
    description: "Getting comfortable with the basics and how things work closer to the machine.",
    percentage: 20,
    color: "#5aa9ff",
    group: "core",
  },
  {
    name: "NumPy & Pandas",
    description: "Wrangling arrays and dataframes before any model ever sees the data.",
    percentage: 35,
    color: "#7dffb2",
    group: "ml",
  },
  {
    name: "scikit-learn",
    description: "Classic ML: regression, trees, clustering, and learning to evaluate them properly.",
    percentage: 25,
    color: "#ffb04d",
    group: "ml",
  },
  {
    name: "Deep Learning",
    description: "Neural nets, backprop and PyTorch. This is the part I'm most excited about.",
    percentage: 10,
    color: "#b27aff",
    group: "ml",
  },
  {
    name: "Math for ML",
    description: "Linear algebra, probability and calculus: the language every model is written in.",
    percentage: 30,
    color: "#ff536f",
    group: "ml",
  },
];

export const roadmap = [
  { step: "01", title: "Math foundations", note: "Linear algebra · Calculus · Probability", state: "doing" },
  { step: "02", title: "Python for data", note: "NumPy · Pandas · Matplotlib", state: "doing" },
  { step: "03", title: "Classical ML", note: "Regression · Trees · SVM · Clustering", state: "next" },
  { step: "04", title: "Deep learning", note: "Backprop · CNNs · RNNs · PyTorch", state: "next" },
  { step: "05", title: "NLP & Vision", note: "Transformers · Embeddings · Detection", state: "later" },
  { step: "06", title: "Ship models", note: "APIs · Deployment · MLOps basics", state: "later" },
] as const;

export const marqueeA = [
  "Python", "NumPy", "Pandas", "scikit-learn", "PyTorch", "TensorFlow", "Matplotlib", "Jupyter", "OpenCV", "Hugging Face",
];
export const marqueeB = [
  "Linear Algebra", "Backpropagation", "Gradient Descent", "CNN", "Transformers", "Regularisation", "Probability", "Embeddings", "Loss Functions", "Attention",
];

export const tabs = [
  { id: "home", label: "Home", code: "01" },
  { id: "projects", label: "Projects", code: "02" },
  { id: "skills", label: "Skills", code: "03" },
  { id: "tools", label: "Tools", code: "04" },
] as const;

export type TabId = (typeof tabs)[number]["id"];

export const GITHUB = "https://github.com/Kunal-Ch21";
export const LEETCODE = "https://leetcode.com/u/Kunal-Ch/";
