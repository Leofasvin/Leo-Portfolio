import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, Download } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold">Leo Fasvin</h1>
          <nav className="flex gap-4 text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#experience" className="hover:underline">Experience</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="about" className="max-w-5xl mx-auto px-4 py-20 text-center">
        <motion.h2 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}} 
          transition={{duration:0.6}}
          className="text-3xl md:text-5xl font-bold"
        >
          Full Stack Developer
        </motion.h2>
        <p className="mt-4 text-lg text-slate-600">
          Building secure, scalable APIs & data solutions using <b>NestJS</b>, <b>TypeScript</b>, <b>PostgreSQL</b>, <b>Python</b>, <b>AWS</b>, and <b>n8n automation</b>.
        </p>
        <div className="flex justify-center gap-6 mt-6 text-slate-700">
          <a href="mailto:leofasvin44@gmail.com" className="flex items-center gap-1"><Mail className="h-4 w-4"/>Email</a>
          <a href="tel:+916374724259" className="flex items-center gap-1"><Phone className="h-4 w-4"/>Call</a>
          <a href="https://github.com/" target="_blank" className="flex items-center gap-1"><Github className="h-4 w-4"/>GitHub</a>
          <a href="https://linkedin.com/" target="_blank" className="flex items-center gap-1"><Linkedin className="h-4 w-4"/>LinkedIn</a>
          <a href="/LeoFasvinResume.pdf" download className="flex items-center gap-1"><Download className="h-4 w-4"/>Resume</a>
        </div>
        <p className="mt-2 text-sm flex items-center justify-center text-slate-500"><MapPin className="h-4 w-4 mr-1"/> Bangalore, India</p>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-5xl mx-auto px-4 py-16">
        <h3 className="text-2xl font-semibold mb-6">Work Experience</h3>
        <div className="space-y-6">
          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">Full Stack Developer — Thought Mobile Technologies</h4>
            <p className="text-sm text-slate-500">Jul 2024 – Present</p>
            <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-700">
              <li>Developed secure REST APIs with <b>NestJS</b> and <b>PostgreSQL</b>.</li>
              <li>Implemented JWT authentication & role-based access control (RBAC).</li>
              <li>Optimized database schemas for multi-device scheduling and content management.</li>
              <li>Integrated Swagger for API documentation.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">Python Developer Intern — Besant Technologies</h4>
            <p className="text-sm text-slate-500">Jan 2024 – Jun 2024</p>
            <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-700">
              <li>Built modular backend components with NestJS.</li>
              <li>Applied clean controller-service architecture.</li>
              <li>Implemented middleware & request validation for APIs.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">AWS & SQL Internship</h4>
            <p className="text-sm text-slate-500">2023</p>
            <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-700">
              <li>Worked with AWS services for deployment and data management.</li>
              <li>Implemented SQL queries and Python scripts for ETL workflows.</li>
              <li>Improved data reliability and automation across projects.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl mx-auto px-4 py-16">
        <h3 className="text-2xl font-semibold mb-6">Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">Digital Signage Platform</h4>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>JWT-based authentication with RBAC.</li>
              <li>Centralized error handling using Exception Filters.</li>
              <li>Reusable services & modular backend logic.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">n8n Automation — Replacing BDM Role</h4>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>Automated business development workflows using <b>n8n</b>.</li>
              <li>Replaced manual BDM tasks with lead scraping, email automation, and follow-ups.</li>
              <li>Reduced human dependency and improved efficiency by 70%.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl shadow bg-white">
            <h4 className="font-semibold">Secure API Platform</h4>
            <ul className="list-disc ml-5 mt-2 text-slate-700 space-y-1">
              <li>Developed scalable API with NestJS + PostgreSQL.</li>
              <li>Integrated Swagger for full API docs.</li>
              <li>Optimized schema design for performance.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h3 className="text-2xl font-semibold mb-4">Get In Touch</h3>
        <p className="text-slate-600">Interested in working together? Let’s connect!</p>
        <div className="flex justify-center gap-6 mt-6 text-slate-700">
          <a href="mailto:leofasvin44@gmail.com" className="flex items-center gap-1"><Mail className="h-4 w-4"/> Email</a>
          <a href="https://linkedin.com/" target="_blank" className="flex items-center gap-1"><Linkedin className="h-4 w-4"/> LinkedIn</a>
          <a href="https://github.com/" target="_blank" className="flex items-center gap-1"><Github className="h-4 w-4"/> GitHub</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-slate-500 py-6 border-t">
        © {new Date().getFullYear()} Leo Fasvin. All rights reserved.
      </footer>
    </div>
  );
}
