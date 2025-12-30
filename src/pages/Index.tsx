import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { Button } from "../components/ui/button.tsx";
import { Card } from "../components/ui/card.tsx";
import {
  Sparkles,
  Video,
  Search,
  Filter,
  Mail,
  Kanban,
  FileText,
  Shield,
  ArrowRight,
  Play,
  CheckCircle2,
  Brain,
  Users,
  Zap,
  Clock,
  Target,
  BarChart3,
  MessageSquare,
  Star,
  TrendingUp,
  Bot,
  ScanLine,
  UserCheck,
  Send,
  Layers,
  PenTool,
} from "lucide-react";

// Floating particles component for hero
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/20"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, "-20%", "120%"],
            x: [null, `${Math.random() * 20 - 10}%`],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}

// Neural network background animation
function NeuralBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-5"
      viewBox="0 0 800 600"
    >
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.circle
          key={`node-${i}`}
          cx={100 + i * 100}
          cy={300 + Math.sin(i) * 100}
          r="8"
          fill="var(--primary)"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.line
          key={`line-${i}`}
          x1={100 + i * 100}
          y1={300 + Math.sin(i) * 100}
          x2={200 + i * 100}
          y2={300 + Math.sin(i + 1) * 100}
          stroke="url(#line-gradient)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </svg>
  );
}

// Animated counter component
function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// Section wrapper with scroll animation
function AnimatedSection({
  children,
  className = "",
  delay = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

// Hero Dashboard Animation
function HeroDashboard() {
  return (
    <motion.div
      className="relative w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <div className="relative bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
        {/* Dashboard header */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <span className="text-sm text-muted-foreground">
              AskJobs.ai Dashboard
            </span>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="p-6 space-y-4">
          {/* Candidate cards */}
          {[
            { name: "Sarah Chen", role: "Senior Developer", match: 94 },
            { name: "Michael Park", role: "Product Designer", match: 89 },
            { name: "Emma Wilson", role: "Data Scientist", match: 87 },
          ].map((candidate, i) => (
            <motion.div
              key={candidate.name}
              className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.2 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center text-primary-foreground font-semibold">
                  {candidate.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-medium text-foreground">{candidate.name}</p>
                  <p className="text-sm text-muted-foreground">{candidate.role}</p>
                </div>
              </div>
              <motion.div
                className="flex items-center gap-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5 + i * 0.2, type: "spring" }}
              >
                <div className="text-right">
                  <motion.span
                    className="text-2xl font-bold text-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 + i * 0.2 }}
                  >
                    {candidate.match}%
                  </motion.span>
                  <p className="text-xs text-muted-foreground">Match</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </motion.div>
            </motion.div>
          ))}

          {/* AI Summary */}
          <motion.div
            className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Summary</span>
            </div>
            <motion.p
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            >
              3 candidates screened. Top match: Sarah Chen with 94% alignment to
              your requirements.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Floating elements */}
      <motion.div
        className="absolute -top-4 -right-4 p-3 bg-card rounded-xl shadow-lg border border-border"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, type: "spring" }}
      >
        <Video className="w-6 h-6 text-primary" />
      </motion.div>
      <motion.div
        className="absolute -bottom-4 -left-4 p-3 bg-card rounded-xl shadow-lg border border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.7, type: "spring" }}
      >
        <Brain className="w-6 h-6 text-primary" />
      </motion.div>
    </motion.div>
  );
}

// Video Interview Flow Animation
function VideoInterviewFlow() {
  const steps = [
    { icon: UserCheck, label: "Select Candidates", delay: 0 },
    { icon: Send, label: "Send Invites", delay: 0.2 },
    { icon: Video, label: "AI Interview", delay: 0.4 },
    { icon: ScanLine, label: "AI Analysis", delay: 0.6 },
    { icon: FileText, label: "Smart Report", delay: 0.8 },
  ];

  return (
    <div className="relative py-8">
      {/* Connection line */}
      <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 transform -translate-y-1/2 hidden md:block" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 relative">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            className="flex flex-col items-center gap-3 relative z-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: step.delay }}
          >
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center shadow-lg shadow-[#C02C2A]/25"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <step.icon className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <span className="text-sm font-medium text-foreground text-center">
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="w-5 h-5 text-primary hidden md:block absolute -right-6 top-1/2 transform -translate-y-1/2 z-20" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Search Animation
function SearchAnimation() {
  const [searchProgress, setSearchProgress] = useState(72);

  useEffect(() => {
    const interval = setInterval(() => {
      setSearchProgress((prev) => {
        if (prev >= 96) return 72;
        return prev + Math.floor(Math.random() * 3) + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <motion.div
        className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Search bar */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3 bg-secondary rounded-xl px-4 py-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <motion.span
              className="text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Senior React Developer with TypeScript...
            </motion.span>
          </div>
        </div>

        {/* Results */}
        <div className="p-6 space-y-3">
          {[
            { name: "Alex Rivera", skills: ["React", "TypeScript", "Node.js"] },
            { name: "Jordan Lee", skills: ["React", "Python", "AWS"] },
            { name: "Casey Morgan", skills: ["React", "TypeScript", "GraphQL"] },
          ].map((candidate, i) => (
            <motion.div
              key={candidate.name}
              className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11]" />
                <div>
                  <p className="font-medium text-foreground">{candidate.name}</p>
                  <div className="flex gap-1 mt-1">
                    {candidate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <motion.div
                className="text-xl font-bold text-primary"
                key={searchProgress + i}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
              >
                {Math.min(searchProgress + i * 3, 98)}%
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating skill badges */}
      <motion.div
        className="absolute -right-4 top-1/4 px-3 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium shadow-lg"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        TypeScript
      </motion.div>
      <motion.div
        className="absolute -left-4 bottom-1/4 px-3 py-1.5 bg-card border border-border rounded-full text-sm font-medium shadow-lg"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        React
      </motion.div>
    </div>
  );
}

// Filter Animation
function FilterAnimation() {
  const filters = [
    { label: "Industry", values: ["Tech", "Finance", "Healthcare"] },
    { label: "Experience", values: ["5+ years", "Senior", "Lead"] },
    { label: "Skills", values: ["React", "TypeScript", "AWS"] },
  ];

  return (
    <div className="bg-card rounded-2xl shadow-xl border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-primary" />
        <span className="font-semibold text-foreground">Smart Filters</span>
      </div>

      <div className="space-y-4">
        {filters.map((filter, i) => (
          <motion.div
            key={filter.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <p className="text-sm text-muted-foreground mb-2">{filter.label}</p>
            <div className="flex flex-wrap gap-2">
              {filter.values.map((value, j) => (
                <motion.button
                  key={value}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + j * 0.1 }}
                >
                  {value}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Result count */}
      <motion.div
        className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Matching Candidates</span>
          <motion.span
            className="text-2xl font-bold text-primary"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, type: "spring" }}
          >
            47
          </motion.span>
        </div>
        <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#C02C2A] to-[#730F11] rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "85%" }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </div>
      </motion.div>
    </div>
  );
}

// Email Campaign Animation
function EmailCampaignAnimation() {
  const emails = [
    { to: "sarah@company.com", subject: "Exciting opportunity at TechCorp..." },
    { to: "mike@startup.io", subject: "Your skills caught our attention..." },
    { to: "alex@dev.com", subject: "Perfect match for our team..." },
  ];

  return (
    <div className="relative">
      <div className="space-y-4">
        {emails.map((email, i) => (
          <motion.div
            key={email.to}
            className="bg-card rounded-xl border border-border p-4 shadow-lg"
            initial={{ opacity: 0, x: 50, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">To: {email.to}</p>
                <p className="font-medium text-foreground mt-1">{email.subject}</p>
                <motion.div
                  className="flex items-center gap-2 mt-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.3 }}
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-xs text-primary">AI Personalized</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Response rate indicator */}
      <motion.div
        className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-card rounded-xl border border-border p-4 shadow-xl"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-500" />
          <div>
            <p className="text-2xl font-bold text-foreground">68%</p>
            <p className="text-xs text-muted-foreground">Response Rate</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ATS Pipeline Animation
function ATSPipelineAnimation() {
  const stages = [
    { name: "Applied", count: 156, color: "bg-blue-500" },
    { name: "Screening", count: 48, color: "bg-yellow-500" },
    { name: "Interview", count: 24, color: "bg-primary" },
    { name: "Offer", count: 8, color: "bg-green-500" },
  ];

  return (
    <div className="bg-card rounded-2xl shadow-xl border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Kanban className="w-5 h-5 text-primary" />
        <span className="font-semibold text-foreground">Hiring Pipeline</span>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.name}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="relative h-32 bg-secondary rounded-xl overflow-hidden mb-3">
              <motion.div
                className={`absolute bottom-0 left-0 right-0 ${stage.color} rounded-xl`}
                initial={{ height: "0%" }}
                whileInView={{ height: `${(stage.count / 156) * 100}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.8 }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  className="text-2xl font-bold text-foreground"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.5, type: "spring" }}
                >
                  {stage.count}
                </motion.span>
              </div>
            </div>
            <p className="text-sm font-medium text-foreground">{stage.name}</p>
          </motion.div>
        ))}
      </div>

      {/* Candidate card preview */}
      <motion.div
        className="mt-6 flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11]" />
          <div>
            <p className="font-medium text-foreground">Moving to Interview</p>
            <p className="text-sm text-muted-foreground">Sarah Chen • Senior Developer</p>
          </div>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button size="sm" className="gap-2">
            <Bot className="w-4 h-4" />
            AI Notes
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

// JD Generator Animation
function JDGeneratorAnimation() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [qualityScore, setQualityScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGenerating(true);
      setQualityScore(0);
      setTimeout(() => {
        const scoreInterval = setInterval(() => {
          setQualityScore((prev) => {
            if (prev >= 94) {
              clearInterval(scoreInterval);
              return 94;
            }
            return prev + Math.floor(Math.random() * 5) + 3;
          });
        }, 50);
      }, 1000);
      setTimeout(() => {
        setIsGenerating(false);
      }, 3000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
      {/* Input section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <PenTool className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">JD Generator</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
            <span className="text-sm text-muted-foreground">Role:</span>
            <span className="text-sm font-medium text-foreground">Senior React Developer</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
            <span className="text-sm text-muted-foreground">Skills:</span>
            <span className="text-sm font-medium text-foreground">React, TypeScript, Node.js</span>
          </div>
        </div>
      </div>

      {/* Generated output */}
      <div className="p-6 bg-primary/5">
        <div className="relative">
          <motion.div
            className="space-y-2"
            animate={isGenerating ? { opacity: [1, 0.5, 1] } : { opacity: 1 }}
            transition={{ duration: 0.5, repeat: isGenerating ? Infinity : 0 }}
          >
            <p className="text-sm text-foreground">
              <span className="text-primary font-semibold">We are looking for</span> a
              passionate Senior React Developer to join our dynamic team...
            </p>
            <p className="text-sm text-foreground">
              <span className="text-primary font-semibold">Requirements:</span> 5+ years
              of React experience, strong TypeScript skills...
            </p>
          </motion.div>

          {/* Quality score */}
          <motion.div
            className="mt-4 flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-sm text-muted-foreground">JD Quality Score</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-green-500 rounded-full"
                  animate={{ width: `${qualityScore}%` }}
                />
              </div>
              <span className="text-sm font-bold text-primary">{qualityScore}%</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Main Component
export default function Index() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AskJobs.ai</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </div>
          <Button className="gap-2 shadow-lg shadow-[#C02C2A]/25 bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] hover:from-[#A01E20] hover:to-[#730F11]">
            Start Hiring <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        className="relative min-h-screen flex items-center pt-20"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <NeuralBackground />
        <FloatingParticles />

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Sparkles className="w-4 h-4" />
                AI-Powered Recruiting Platform
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Hire Smarter. Faster.{" "}
              <span className="text-primary">With AI That Actually Understands Talent.</span>
            </motion.h1>

            <motion.p
              className="text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              AI-powered hiring platform that screens, matches, and engages
              candidates — before you even speak to them.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Button size="lg" className="gap-2 shadow-lg shadow-[#C02C2A]/25 bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] hover:from-[#A01E20] hover:to-[#730F11] text-lg px-8">
                Start Hiring with AI <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="secondary" className="gap-2 text-lg px-8">
                <Play className="w-5 h-5" /> See How It Works
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="flex items-center gap-6 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">SOC 2 Compliant</span>
              </div>
            </motion.div>
          </div>

          <HeroDashboard />
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-3 rounded-full bg-primary"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* USP: AI Video Interview */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-background to-secondary/30" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Video className="w-4 h-4" />
              Your Competitive Edge
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              AI-Powered First Round Screening
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let AI conduct the initial interview while you focus on the best
              candidates. Intelligent screening that evaluates communication,
              confidence, and skills.
            </p>
          </div>

          <VideoInterviewFlow />

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                icon: Clock,
                title: "3-Day Window",
                description: "Candidates complete interviews at their convenience within a 3-day period",
              },
              {
                icon: MessageSquare,
                title: "Smart Questions",
                description: "AI generates questions based on JD requirements and candidate resume",
              },
              {
                icon: BarChart3,
                title: "Detailed Reports",
                description: "Get comprehensive analysis of communication, skills, and cultural fit",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-shadow border-primary/10 hover:border-primary/30">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Smart Talent Search */}
      <AnimatedSection className="py-24" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <SearchAnimation />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Search className="w-4 h-4" />
                Smart Search
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">
                Beyond Keywords.{" "}
                <span className="text-primary">Find the Right Talent Instantly.</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Our AI understands context, skill synonyms, and related
                technologies. Search for {"React"} and find candidates who also know
                Vue, Angular, and modern JavaScript.
              </p>
              <ul className="space-y-4">
                {[
                  "JD-based AI search with semantic understanding",
                  "Match percentage for every candidate",
                  "Skill synonyms and related tech automatically mapped",
                  "Boolean + AI-enhanced search combined",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Advanced Filters */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Filter className="w-4 h-4" />
                Precision Filtering
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">
                Precision Filtering,{" "}
                <span className="text-primary">Powered by Intelligence</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Cut through the noise with intelligent filters. From industry
                and experience to certifications and sub-specializations — find
                exactly who you need.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Industry", "Experience", "Education", "Certifications", "Skill Sets", "Sub-specializations"].map(
                  (filter, i) => (
                    <motion.div
                      key={filter}
                      className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{filter}</span>
                    </motion.div>
                  )
                )}
              </div>
            </div>
            <FilterAnimation />
          </div>
        </div>
      </AnimatedSection>

      {/* Bulk Email Campaigns */}
      <AnimatedSection className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <EmailCampaignAnimation />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Mail className="w-4 h-4" />
                Smart Outreach
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">
                Personalized Outreach{" "}
                <span className="text-primary">at Scale</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Send bulk invites that feel human. AI personalizes every message
                using candidate name, skills, experience, and job details. No
                robotic emails.
              </p>
              <ul className="space-y-4">
                {[
                  "AI writes personalized messages for each candidate",
                  "Dynamic content based on skills and experience",
                  "Higher response rates than template emails",
                  "Track opens, clicks, and responses",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ATS Pipeline */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-6">
              <Kanban className="w-4 h-4" />
              Complete ATS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              One Intelligent Pipeline.{" "}
              <span className="text-primary">Total Control.</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track every candidate from application to offer. Add notes, rate
              candidates, and update status in real-time with AI-powered
              recommendations.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <ATSPipelineAnimation />
          </div>
        </div>
      </AnimatedSection>

      {/* AI Job Posting */}
      <AnimatedSection className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <FileText className="w-4 h-4" />
                JD Assistant
              </span>
              <h2 className="text-3xl md:text-4xl font-bold">
                Write Better Job Descriptions{" "}
                <span className="text-primary">in Seconds</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Enter role, skills, and experience level. AI generates clear,
                compelling job descriptions with industry-standard keywords
                optimized to attract the best candidates.
              </p>
              <ul className="space-y-4">
                {[
                  "Generate complete JDs from minimal input",
                  "Industry-standard keywords included",
                  "Optimized for better applicant quality",
                  "JD Quality Score ensures effectiveness",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <JDGeneratorAnimation />
          </div>
        </div>
      </AnimatedSection>

      {/* Trust & Efficiency */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted by Leading Companies
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built for startups, enterprises, and agencies. Reduce screening
              time, hire faster, and find better matches.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                value: 75,
                suffix: "%",
                label: "Reduction in Screening Time",
                icon: Clock,
              },
              { value: 3, suffix: "x", label: "Faster Time-to-Hire", icon: Zap },
              {
                value: 89,
                suffix: "%",
                label: "Better Match Quality",
                icon: Target,
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center p-8 bg-card rounded-2xl border border-border shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Company logos placeholder */}
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-32 h-12 bg-muted-foreground/20 rounded-lg"
              />
            ))}
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
            {[
              { icon: Shield, label: "SOC 2 Type II" },
              { icon: Star, label: "GDPR Compliant" },
              { icon: Layers, label: "Enterprise Ready" },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <badge.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Final CTA */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <NeuralBackground />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center mx-auto mb-8 shadow-lg shadow-[#C02C2A]/25">
              <Brain className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              Let AI Handle the Screening.{" "}
              <span className="text-primary">You Focus on Hiring the Best.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of recruiters who have transformed their hiring
              process with AskJobs.ai
            </p>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                className="gap-2 shadow-xl shadow-[#C02C2A]/30 bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] hover:from-[#A01E20] hover:to-[#730F11] text-lg px-10 py-6 h-auto"
              >
                Start Hiring Smarter Today <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
            <p className="text-sm text-muted-foreground mt-6">
              Free 14-day trial • No credit card required
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">AskJobs.ai</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AskJobs.ai. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
