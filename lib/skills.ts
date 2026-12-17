import type { LucideIcon } from "lucide-react";
import { Brain, Code2, Cloud, Database, FlaskConical, Layers, Sparkles, Wrench } from "lucide-react";

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  skills: readonly string[];
};

// Fallback for technologies not available in Tech Stack Icons.
const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const stackIcon = (name: string) => `/icons/tech-stack/${name}.svg`;

// Prefer locally hosted Tech Stack Icons, with existing icons for missing brands.
export const skillIconMap: Record<string, string> = {
  // Languages
  "Java": stackIcon("java"),
  "Python": stackIcon("python"),
  "JavaScript": stackIcon("js"),

  // AI Frameworks
  "LangChain": stackIcon("langchain"),
  "LangGraph": stackIcon("langgraph"),
  "LangSmith": stackIcon("langsmith"),
  "FastAPI": stackIcon("fastapi"),
  "Pydantic": devicon("pydantic"),

  // Backend
  "Spring Boot": stackIcon("spring"),
  "Hibernate": stackIcon("hibernate"),
  "Spring Security": stackIcon("spring"),
  "Spring Data JPA": stackIcon("spring"),
  "RESTful APIs": "",
  "JWT Authentication": "",

  // Databases
  "MySQL": stackIcon("mysql"),
  "PostgreSQL": stackIcon("postgresql"),
  "Redis": stackIcon("redis"),
  "Qdrant": "https://cdn.simpleicons.org/qdrant",
  "Neo4j": stackIcon("neo4j"),
  "ChromaDB": "",
  "FAISS": "",
  "pgvector": "",

  // Cloud
  "AWS": stackIcon("aws"),
  "AWS (EC2, S3, RDS, IAM)": stackIcon("aws"),
  "Docker": stackIcon("docker"),
  "Docker Compose": stackIcon("docker"),

  // Tools
  "Git": stackIcon("git"),
  "Maven": devicon("maven"),
  "Postman": stackIcon("postman"),

  // Testing
  "JUnit": devicon("junit"),
  "Mockito": "",
  "PyTest": stackIcon("pytest"),
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    title: "AI / ML",
    icon: Brain,
    skills: ["RAG Pipelines", "AI Agents", "Prompt Engineering", "LLM Evaluation", "Semantic Search", "NLP"],
  },
  {
    title: "AI Frameworks",
    icon: Sparkles,
    skills: ["LangChain", "LangGraph", "LangSmith", "FastAPI", "Pydantic"],
  },
  {
    title: "Backend",
    icon: Layers,
    skills: ["Spring Boot", "Hibernate", "Spring Security", "Spring Data JPA", "FastAPI", "RESTful APIs", "JWT Authentication"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "Redis", "Qdrant", "ChromaDB", "FAISS", "pgvector", "Neo4j"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS (EC2, S3, RDS, IAM)", "Docker", "Docker Compose"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "Maven", "Postman"],
  },
  {
    title: "Testing",
    icon: FlaskConical,
    skills: ["JUnit", "Mockito", "PyTest"],
  },
];
