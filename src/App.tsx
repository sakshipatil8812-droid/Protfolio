/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Github, 
  Award, 
  CheckCircle2, 
  BarChart3, 
  Palette, 
  Megaphone,
  FileText,
  Download
} from "lucide-react";

export default function App() {
  const projects = [
    {
      title: "Recruitment Marketing Campaign Strategy",
      problem: "Identified significant engagement gaps in job promotions leading to low applicant quality and high cost-per-hire.",
      whyItMatters: "Employer branding directly impacts the talent pipeline; a weak digital presence filters out top-tier candidates before they even apply.",
      solution: "Developed a structured content marketing strategy focused on 'Employee Value Proposition' (EVP). Created 20+ branded creatives and promotional videos to humanize the brand.",
      techStack: ["Canva", "Video Editing", "Marketing Analytics", "Social Media Management"],
      metrics: "Enhanced employer branding visibility; 20+ high-impact creatives delivered for digital campaigns.",
      demoLink: "#",
      githubLink: "#"
    }
  ];

  const experience = [
    {
      role: "Marketing & Recruitment Intern",
      company: "Skymount Inc",
      period: "Internship",
      bullets: [
        "Executed data-driven recruitment marketing strategies to strengthen employer branding across digital channels.",
        "Designed and deployed 20+ high-conversion creatives using Canva for multi-channel digital campaigns.",
        "Optimized social media outreach workflows, resulting in improved applicant engagement and response rates.",
        "Streamlined candidate screening and coordination processes to reduce time-to-hire."
      ]
    }
  ];

  const skills = {
    "Strategy & Analytics": ["Marketing Analytics", "Business Analytics", "Consumer Behavior", "Campaign Strategy"],
    "Creative & Content": ["Content Creation", "Branding", "Canva Design", "Video Editing"],
    "Digital Channels": ["Digital Marketing", "Social Media Marketing", "Recruitment Marketing", "Employer Branding"]
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tighter text-xl">SP.</span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-emerald-600 transition-colors">About</a>
            <a href="#projects" className="hover:text-emerald-600 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-emerald-600 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
          </div>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 transition-all flex items-center gap-2">
            Resume <Download size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
              Available for Marketing Management Roles
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Driving Brand Growth Through <span className="text-emerald-600">Data-Driven</span> Storytelling.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              BBA Marketing specialist focused on bridging the gap between creative content and measurable campaign performance.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-600 transition-all flex items-center gap-2 group">
                View Case Studies <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="border border-slate-200 px-8 py-4 rounded-full font-semibold hover:bg-slate-50 transition-all">
                Hire Me
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50 border-y border-slate-100 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">About Me</h2>
            <h3 className="text-3xl font-bold mb-6">Strategic Marketer with a Creative Edge.</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              I am a final-year BBA student at KLE Society’s College of Business Administration, specializing in Marketing. My approach combines the analytical rigor of business analytics with the creative intuition of digital branding.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              With hands-on experience in recruitment marketing at Skymount Inc, I've learned how to position brands to attract top talent and engage audiences through high-impact visual storytelling.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Analytics First</h4>
                  <p className="text-xs text-slate-500">Decisions backed by data.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                  <Palette size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Visual Branding</h4>
                  <p className="text-xs text-slate-500">Canva & Video specialist.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-bold mb-6 flex items-center gap-2">
              <Megaphone size={18} className="text-emerald-600" /> Core Strengths
            </h4>
            <ul className="space-y-4">
              {[
                "Digital Campaign Execution",
                "Employer Branding Strategy",
                "Content Creation & Curation",
                "Marketing Analytics & Reporting",
                "Social Media Outreach Optimization"
              ].map((strength, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">Case Studies</h2>
            <h3 className="text-4xl font-bold">Proof of Work</h3>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <div key={index} className="grid md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-5 space-y-6">
                  <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center group cursor-pointer relative">
                    <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/10 transition-colors" />
                    <FileText size={48} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                  <div className="flex gap-4">
                    <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all">
                      View Demo <ExternalLink size={16} />
                    </button>
                    <button className="flex-1 border border-slate-200 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                      GitHub <Github size={16} />
                    </button>
                  </div>
                </div>
                <div className="md:col-span-7">
                  <h4 className="text-2xl font-bold mb-4">{project.title}</h4>
                  
                  <div className="space-y-6">
                    <div>
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">The Problem</h5>
                      <p className="text-slate-700">{project.problem}</p>
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Why it Matters</h5>
                      <p className="text-slate-700 italic">"{project.whyItMatters}"</p>
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">The Approach</h5>
                      <p className="text-slate-700">{project.solution}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Impact & Metrics</h5>
                      <p className="text-emerald-900 font-medium">{project.metrics}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-900 text-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Experience</h2>
            <h3 className="text-4xl font-bold">Professional Journey</h3>
          </div>

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l border-slate-700">
                <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <div>
                    <h4 className="text-2xl font-bold">{exp.role}</h4>
                    <p className="text-emerald-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-slate-400 text-sm font-mono">{exp.period}</span>
                </div>
                <ul className="space-y-4 max-w-3xl">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="text-slate-300 leading-relaxed flex gap-3">
                      <span className="text-emerald-400 mt-1.5">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">Expertise</h2>
            <h3 className="text-4xl font-bold">Technical Arsenal</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div key={index} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors group">
                <h4 className="font-bold text-lg mb-6 text-slate-900 group-hover:text-emerald-600 transition-colors">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section className="py-24 px-6 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-emerald-600" /> Certifications
            </h3>
            <div className="space-y-4">
              {[
                "Business Analytics",
                "Digital Marketing",
                "Canva Design",
                "Recruitment Marketing"
              ].map((cert, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="font-medium text-slate-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-emerald-600" /> Leadership
            </h3>
            <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Runner-Up – General Championship</h4>
              <p className="text-slate-600 leading-relaxed">
                Coordinated and promoted large-scale cultural events, managing cross-functional teams and driving audience engagement through targeted promotion strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">
            Ready to scale your <span className="text-emerald-600">brand impact?</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            I'm currently looking for opportunities in Marketing Management where I can apply my analytical skills and creative drive.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href="mailto:sakshipatil8812@gmail.com" className="w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-emerald-600 transition-all flex items-center justify-center gap-3">
              <Mail size={24} /> sakshipatil8812@gmail.com
            </a>
            <a href="https://linkedin.com/in/sakshipatil" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto border border-slate-200 px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
              <Linkedin size={24} className="text-blue-600" /> LinkedIn Profile
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm">© 2024 Sakshi Patil. Built for impact.</p>
          <div className="flex gap-8 text-slate-400 text-sm">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* SEO & Strategy Hidden Section (For Reviewers) */}
      <div className="hidden">
        <h2>SEO Bio</h2>
        <p>
          Sakshi Patil is a results-driven Marketing Specialist and BBA student at KLE Society’s College of Business Administration. With a strong foundation in Marketing Management, Consumer Behavior, and Business Analytics, Sakshi specializes in digital marketing campaigns and recruitment marketing strategies. Her professional experience includes a pivotal internship at Skymount Inc, where she executed employer branding initiatives and designed high-converting digital creatives. Sakshi is proficient in Canva, video editing, and marketing analytics, leveraging data to drive brand growth and campaign performance. She is a strategic thinker with a proven track record of coordinating large-scale cultural events and optimizing social media outreach. Seeking a Marketing Management role to support brand performance and audience engagement.
        </p>
      </div>
    </div>
  );
}
