import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, ExternalLink, Menu, X, ArrowRight, MapPin } from "lucide-react";
import { toast } from "sonner";

const navItems = ["hero", "about", "experience", "projects", "skills", "certifications", "contact"];

const projectAccent = {
  slate: "border-[var(--portfolio-slate)]/20",
  teal: "border-[var(--portfolio-teal)]/25",
  amber: "border-[var(--portfolio-amber)]/30",
  plum: "border-[var(--portfolio-plum)]/25",
};

export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Message sent successfully. I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to send message");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await contactMutation.mutateAsync(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsNavOpen(false);
  };

  return (
    <div className="portfolio-shell min-h-screen text-foreground">
      <nav className="sticky top-0 z-50 border-b border-border/70 bg-[var(--portfolio-nav)]/90 shadow-[0_12px_40px_rgba(18,38,45,0.08)] backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <button
            onClick={() => scrollToSection("hero")}
            className="group text-left text-lg font-bold tracking-tight text-[var(--portfolio-ink)]"
          >
            Chaarukesh Abhi CH
            <span className="block h-px w-0 bg-[var(--portfolio-teal)] transition-all duration-300 group-hover:w-full" />
          </button>

          <div className="hidden md:flex gap-7">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="group relative text-sm font-medium capitalize text-muted-foreground transition-colors duration-300 hover:text-[var(--portfolio-ink)]"
              >
                {item}
                <span className="absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-[var(--portfolio-teal)] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <button
            className="md:hidden rounded-md border border-border/70 p-2 text-[var(--portfolio-ink)] transition-colors duration-200 hover:bg-card"
            onClick={() => setIsNavOpen(!isNavOpen)}
            aria-label={isNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isNavOpen}
          >
            {isNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isNavOpen && (
          <div className="md:hidden border-t border-border/70 bg-card/95">
            <div className="container flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="rounded-md px-2 py-2 text-left text-sm font-medium capitalize text-muted-foreground transition-colors hover:bg-secondary hover:text-[var(--portfolio-ink)]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>
        <section id="hero" className="section relative overflow-hidden pt-20 sm:pt-24 lg:pt-28">
          <div className="container relative grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-teal)]/25 bg-card/75 px-4 py-2 text-sm font-medium text-[var(--portfolio-teal)] shadow-sm">
                <MapPin size={15} />
                Chennai based AI/ML Engineer
              </div>
              <h1 className="mb-5 max-w-4xl text-[var(--portfolio-ink)]">
                Building reliable AI systems from research ideas to production workflows.
              </h1>
              <p className="mb-5 text-lg font-semibold text-[var(--portfolio-slate)] sm:text-xl">
                Generative AI Engineer | NLP & ML | LLM Fine-Tuning | RAG Systems
              </p>
              <p className="mb-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
                CS graduate experienced in Python, machine learning, and NLP. I work across fine-tuning, retrieval pipelines, model evaluation, and deployment for practical AI products.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="gap-2 bg-[var(--portfolio-ink)] text-white shadow-lg shadow-slate-900/15 hover:bg-[var(--portfolio-teal)]">
                  <a href="https://github.com/ChaarukeshAbhi" target="_blank" rel="noopener noreferrer">
                    <Github size={18} /> GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" className="gap-2 border-[var(--portfolio-slate)]/20 bg-card/70 hover:border-[var(--portfolio-teal)] hover:text-[var(--portfolio-teal)]">
                  <a href="https://www.linkedin.com/in/chaarukesh-abhi-77a9832a1" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={18} /> LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" className="gap-2 border-[var(--portfolio-slate)]/20 bg-card/70 hover:border-[var(--portfolio-teal)] hover:text-[var(--portfolio-teal)]">
                  <a href="https://huggingface.co/Chaarukesh" target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} /> HuggingFace
                  </a>
                </Button>
                <Button onClick={() => scrollToSection("contact")} variant="ghost" className="gap-2 text-[var(--portfolio-ink)] hover:bg-[var(--portfolio-teal)]/10">
                  <Mail size={18} /> Contact
                </Button>
              </div>
            </div>

            <div className="hero-panel">
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--portfolio-teal)]">Focus</p>
                <h2 className="mt-2 text-2xl text-[var(--portfolio-ink)] sm:text-3xl">Applied AI engineering</h2>
              </div>
              <div className="space-y-4">
                {["RAG pipelines with measurable retrieval quality", "LoRA fine-tuning and inference deployment", "Multi-agent NLP systems with observability"].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-md border border-border/70 bg-white/55 p-4 shadow-sm">
                    <ArrowRight className="mt-1 text-[var(--portfolio-teal)]" size={18} />
                    <p className="text-sm font-medium text-[var(--portfolio-slate)]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container max-w-5xl">
            <h2 className="section-title">About Me</h2>
            <div className="grid gap-6 md:grid-cols-[1.25fr_0.75fr]">
              <Card className="professional-card p-6 sm:p-8">
                <h3 className="mb-4 text-xl text-[var(--portfolio-ink)]">Professional Background</h3>
                <p className="mb-4 text-muted-foreground">
                  I'm a CS graduate with a strong foundation in Python, Machine Learning (TensorFlow, PyTorch, Scikit-learn), and NLP. My work spans linear algebra, probability, statistics, fine-tuning LLMs with LoRA, building RAG pipelines, and orchestrating multi-agent NLP systems.
                </p>
                <p className="text-muted-foreground">
                  I'm comfortable with data preprocessing, model evaluation, and production deployment. I'm currently seeking AI/ML and Data Science opportunities where I can contribute to practical, high-impact systems.
                </p>
              </Card>
              <Card className="professional-card p-6 sm:p-8">
                <h3 className="mb-4 text-xl text-[var(--portfolio-ink)]">Education</h3>
                <p className="font-semibold text-[var(--portfolio-slate)]">B.E. in Computer Science & Engineering</p>
                <p className="mt-3 text-sm text-muted-foreground">Meenakshi Sundararajan Engineering College, Chennai</p>
                <p className="mt-2 text-sm font-medium text-[var(--portfolio-teal)]">Completed April 2026 | CGPA: 7.99 / 10</p>
              </Card>
            </div>
          </div>
        </section>

        <section id="experience" className="section section-band">
          <div className="container max-w-5xl">
            <h2 className="section-title">Experience</h2>
            <div className="space-y-6">
              <Card className="professional-card p-6 sm:p-8">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl text-[var(--portfolio-ink)]">AI/ML Intern</h3>
                    <p className="text-muted-foreground">8Queens Software Technologies Pvt. Ltd.</p>
                  </div>
                  <span className="text-sm font-medium text-[var(--portfolio-teal)]">Jul 2025 - Aug 2025</span>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--portfolio-teal)]" /><span>Used structure-aware PDF chunking with Llama 3B + FAISS to build a production RAG chatbot with observability across ingestion, retrieval, and API stages.</span></li>
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--portfolio-teal)]" /><span>Applied vector indexing and chunking optimisations, reducing query latency by roughly 30% through systematic model evaluation.</span></li>
                </ul>
              </Card>

              <Card className="professional-card p-6 sm:p-8">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl text-[var(--portfolio-ink)]">Web Development Intern</h3>
                    <p className="text-muted-foreground">Trios Technology</p>
                  </div>
                  <span className="text-sm font-medium text-[var(--portfolio-teal)]">Feb 2024 - Mar 2024</span>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--portfolio-teal)]" /><span>Built a full-stack website with HTML, CSS, and MySQL, using schema-optimised queries to maintain stable production performance.</span></li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container max-w-6xl">
            <h2 className="section-title">Featured Projects</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Boardroom Agent",
                  copy: "A multi-agent meeting intelligence system using LangGraph for structured meeting analysis with advanced NLP capabilities.",
                  detail: "Applied speech-to-text, multilingual processing, and sentence embeddings within a multi-agent pipeline. Built a cross-model evaluation framework achieving WER 0.4 in multi-speaker environments.",
                  tags: ["LangGraph", "Python", "RAG", "Gemini", "Groq"],
                  href: "https://github.com/ChaarukeshAbhi/boardroom-agent",
                  cta: "GitHub",
                  accent: "slate" as const,
                  icon: Github,
                },
                {
                  title: "Customer Support Bot",
                  copy: "Fine-tuned Qwen2.5 model deployed as a production-ready customer support assistant with reduced hallucinations.",
                  detail: "Fine-tuned Qwen2.5 (1.5B) using LoRA on the Bitext customer support dataset. Deployed via Modal.com GPU endpoint and Hugging Face Spaces.",
                  tags: ["Python", "PyTorch", "Qwen2.5", "LoRA", "Gradio"],
                  href: "https://huggingface.co/spaces/Chaarukesh/customer-support-bot",
                  cta: "Live Project",
                  accent: "teal" as const,
                  icon: ExternalLink,
                },
                {
                  title: "Text-to-SQL",
                  copy: "LLM-powered SQL generation with dialect support and security measures for multiple database systems.",
                  detail: "Used LLaMA 3.3 70B with session-scoped schema awareness across MySQL, PostgreSQL, SQLite, and MongoDB. Implemented prompt injection detection.",
                  tags: ["Python", "Flask", "LLaMA 3.3", "React", "Groq"],
                  href: "https://github.com/ChaarukeshAbhi/Text-To-SQL",
                  cta: "GitHub",
                  accent: "plum" as const,
                  icon: Github,
                },
                {
                  title: "Stock Analysis System",
                  copy: "AI-powered stock market dashboard with interactive charts and intelligent analysis on stock health and patterns.",
                  detail: "Full-stack application for stock tracking, chart exploration, and AI-generated analysis on stock health and trading signals.",
                  tags: ["Python", "Flask", "AI Analysis", "Charts"],
                  href: "https://github.com/ChaarukeshAbhi/stock-analysis-system",
                  cta: "GitHub",
                  accent: "amber" as const,
                  icon: Github,
                },
              ].map((project) => {
                const Icon = project.icon;
                return (
                  <Card key={project.title} className={`professional-card flex flex-col p-6 sm:p-7 ${projectAccent[project.accent]}`}>
                    <h3 className="mb-2 text-xl text-[var(--portfolio-ink)]">{project.title}</h3>
                    <p className="mb-4 text-sm font-medium text-[var(--portfolio-slate)]">{project.copy}</p>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} className="portfolio-badge">{tag}</Badge>
                      ))}
                    </div>
                    <p className="mb-6 flex-grow text-sm text-muted-foreground">{project.detail}</p>
                    <Button asChild variant="outline" size="sm" className="w-fit gap-2 border-[var(--portfolio-slate)]/20 bg-white/60 hover:border-[var(--portfolio-teal)] hover:text-[var(--portfolio-teal)]">
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        <Icon size={16} /> {project.cta}
                      </a>
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="section section-band">
          <div className="container max-w-5xl">
            <h2 className="section-title">Technical Skills</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {[
                ["Languages & ML Libraries", ["Python", "NumPy", "Pandas", "TensorFlow", "PyTorch", "Scikit-learn", "JavaScript", "TypeScript", "SQL", "PostgreSQL"]],
                ["AI / NLP / GenAI", ["LangChain", "LangGraph", "RAG", "FAISS", "Pinecone", "Sentence Transformers", "Prompt Engineering", "LoRA Fine-Tuning", "Hugging Face", "OpenAI API"]],
                ["Backend", ["FastAPI", "Flask", "Redis", "Celery", "WebSocket", "Node.js", "Docker", "REST APIs", "CI/CD", "Async Pipelines"]],
                ["Agentic Systems & Evaluation", ["Multi-Agent Orchestration", "Memory Management", "Context Management", "Fallback Strategies", "Model Evaluation", "WER", "Accuracy", "Monitoring", "Logging"]],
              ].map(([title, skills]) => (
                <div key={title as string} className="professional-card rounded-lg p-6">
                  <h3 className="mb-4 text-lg text-[var(--portfolio-ink)]">{title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {(skills as string[]).map((skill) => (
                      <Badge key={skill} className="portfolio-badge cursor-default">{skill}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="section">
          <div className="container max-w-5xl">
            <h2 className="section-title">Certifications & Achievements</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                ["Certifications", ["LangChain for LLM App Dev (DeepLearning.AI)", "Developer's Guide to LLM Prompting (Weights & Biases)", "Docker Foundations (LinkedIn Learning)", "Intro to MCP (Anthropic)", "AI Fluency & Frameworks (Anthropic)", "MongoDB Basics (MongoDB University)"]],
                ["Achievements", ["3rd Prize - Creator's Clash UI/UX 2024", "30-Hour Hackathon Participant, MSEC", "Sponsorship Team - Kranti 2K25"]],
              ].map(([title, items]) => (
                <div key={title as string} className="professional-card rounded-lg p-6">
                  <h3 className="mb-4 text-lg text-[var(--portfolio-ink)]">{title}</h3>
                  <ul className="space-y-3">
                    {(items as string[]).map((item) => (
                      <li key={item} className="flex gap-3 text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--portfolio-teal)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-band">
          <div className="container max-w-3xl">
            <h2 className="section-title">Get In Touch</h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-muted-foreground">
              Have a question or want to collaborate? Send me a message and I'll get back to you as soon as possible.
            </p>

            <Card className="professional-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--portfolio-ink)]">Name</label>
                  <Input id="name" type="text" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required disabled={isSubmitting} />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--portfolio-ink)]">Email</label>
                  <Input id="email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required disabled={isSubmitting} />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--portfolio-ink)]">Message</label>
                  <Textarea id="message" placeholder="Your message here..." rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required disabled={isSubmitting} />
                </div>

                <Button type="submit" className="w-full bg-[var(--portfolio-ink)] text-white shadow-lg shadow-slate-900/15 hover:bg-[var(--portfolio-teal)] disabled:cursor-not-allowed disabled:opacity-50" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>

            <div className="mt-8 text-center">
              <p className="mb-4 text-muted-foreground">Or reach out directly:</p>
              <div className="flex flex-col justify-center gap-2 text-sm sm:flex-row sm:gap-4 sm:text-base">
                <a href="mailto:chaarukeshabhi.work@gmail.com" className="break-all text-[var(--portfolio-teal)] hover:text-[var(--portfolio-ink)]">
                  chaarukeshabhi.work@gmail.com
                </a>
                <span className="hidden text-muted-foreground sm:inline">/</span>
                <a href="tel:+919585020513" className="text-[var(--portfolio-teal)] hover:text-[var(--portfolio-ink)]">
                  +91-9585020513
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70 bg-[var(--portfolio-nav)]/80 py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>Copyright 2026 Chaarukesh Abhi CH. All rights reserved.</p>
          <p className="mt-2">Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
