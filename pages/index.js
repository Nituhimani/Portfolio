import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const projects = [
    {
      title: "Suspicious Activity & Person Re-ID (Surveillance)",
      stack: "PyTorch, OpenCV, DeepSORT, YOLOv8, ReID",
      description:
        "Real-time detection of anomalous behaviors and re-identification across cameras for security analytics.",
    },
    {
      title: "RAG-Based Chatbot (Hybrid Open & Closed Models)",
      stack: "LangChain, OpenAI/Gemini, FAISS, Next.js",
      description:
        "Retrieval-augmented chatbot combining proprietary and open models with vector search and guardrails.",
    },
    {
      title: "Fine-Tuned LLM using LoRA",
      stack: "Hugging Face, PEFT, Transformers, bitsandbytes",
      description:
        "Parameter-efficient fine-tuning for domain-specific instruction following and summarization.",
    },
    {
      title: "Multi-Agent AI Assistant (LangGraph)",
      stack: "LangGraph, LangChain, Tools/Agents, Python",
      description:
        "Task-decomposed multi-agent system with planner, researcher, and executor agents coordinating via graph state.",
    },
    {
      title: "AI Interviewer (Gemini API)",
      stack: "Gemini API, Next.js, Streaming UI",
      description:
        "Interactive interviewer that asks role-specific questions, evaluates answers, and provides feedback.",
    },
    {
      title: "Pakistan Army Detection System",
      stack: "YOLOv8, Vision Transformers, Computer Vision",
      description:
        "Object detection pipeline tailored for uniform and insignia recognition in surveillance footage.",
    },
  ];

  return (
    <>
      <Head>
        <title>Himani Priyadarshini · AI/ML Portfolio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Portfolio of Himani Priyadarshini — AI & ML Engineer, LLM Developer."
        />
      </Head>
      <Navbar />

      {/* Hero */}
      <main id="home" className="container mx-auto">
        <section className="py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold tracking-wide gradient-text">AI & ML Engineer | LLM Developer</p>
              <h1 className="mt-3 text-3xl md:text-5xl font-bold text-navy leading-tight">
                Hi, I'm <span className="gradient-text">Himani Priyadarshini</span>
              </h1>
              <p className="mt-4 text-slate-700">
                Final-year B.Tech (CSE-AIML) specializing in building intelligent systems — LLMs, RAG, multi-agent workflows, and computer vision.
              </p>
              <div className="mt-6 flex flex-wrap gap-3" id="resume">
                <a href="/Workspace_Nitu.pdf" className="btn btn-primary" download>
                  Download Resume
                </a>
                <a href="#projects" className="btn btn-secondary">View Projects</a>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-accent">📧</span>
                  <a href="mailto:nituhimani@gmail.com" className="text-slate-700 hover:text-accent transition-colors">nituhimani@gmail.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">📱</span>
                  <a href="tel:+919937961217" className="text-slate-700 hover:text-accent transition-colors">9937961217</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">💼</span>
                  <a href="https://www.linkedin.com/in/himani-priyadarshini/" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-accent transition-colors">LinkedIn Profile</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">📍</span>
                  <span className="text-slate-700">Bhanjanagar, Odisha</span>
                </div>
              </div>
            </div>
            <div className="md:justify-self-end">
              <div className="relative aspect-square w-full max-w-xs md:max-w-sm rounded-2xl border border-slate-200 p-4 overflow-hidden">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-100 via-emerald-50 to-cyan-100" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
                <div className="relative h-full w-full flex items-center justify-center">
                  <div className="text-7xl animate-pulse">🧠</div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-accent to-teal-400 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-12">
          <h2 className="section-title">Projects</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.title} title={p.title} stack={p.stack} description={p.description} />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-12">
          <h2 className="section-title">Skills</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="card">
              <h3 className="font-semibold text-navy">Languages</h3>
              <p className="mt-2 text-sm text-slate-700">Python, JavaScript/TypeScript, SQL</p>
            </div>
            <div className="card">
              <h3 className="font-semibold text-navy">Frameworks</h3>
              <p className="mt-2 text-sm text-slate-700">PyTorch, TensorFlow, FastAPI, Next.js, Node.js</p>
            </div>
            <div className="card">
              <h3 className="font-semibold text-navy">LLM Tools</h3>
              <p className="mt-2 text-sm text-slate-700">Hugging Face, LangChain, LangGraph, OpenAI API, Gemini API, FAISS</p>
            </div>
            <div className="card">
              <h3 className="font-semibold text-navy">Domains</h3>
              <p className="mt-2 text-sm text-slate-700">RAG Systems, Multi-Agent Systems, Computer Vision, MLOps, Prompt Engineering</p>
            </div>
          </div>
        </section>

        {/* Leadership & Achievements */}
        <section id="about" className="py-12">
          <h2 className="section-title">Leadership & Achievements</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            <li className="card">
              <p className="font-medium text-navy">ML Lead – GDSC SUIIT</p>
              <p className="text-sm text-slate-700 mt-1">Organized ML workshops, mentored peers, and led project initiatives.</p>
            </li>
            <li className="card">
              <p className="font-medium text-navy">Assistant Secretary – Innovation Club, SUIIT</p>
              <p className="text-sm text-slate-700 mt-1">Coordinated innovation events and university-wide tech activities.</p>
            </li>
            <li className="card">
              <p className="font-medium text-navy">Hacktoberfest 2024</p>
              <p className="text-sm text-slate-700 mt-1">Contributed 6+ PRs to open-source; completed DeepLearning.AI courses.</p>
            </li>
            <li className="card">
              <p className="font-medium text-navy">Chess Champion (3×)</p>
              <p className="text-sm text-slate-700 mt-1">Multiple-time winner in collegiate chess competitions.</p>
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}


