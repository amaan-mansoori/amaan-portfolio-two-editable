'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import EditableImage from './EditableImage';
import EditableSection from './EditableSection';
/*
  Personalised using the information you provided:
  - Tagline choice: A
  - College: LNCT group of colleges
  - Skills & Certifications: selected and summarized
*/
export default function EditablePortfolio() {
  const [dark, setDark] = useState(true);
  useEffect(()=> {
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);
  const [profile, setProfile] = useState({
    photo: '',
    name: 'Amaan Mansoori',
    title: 'Aspiring Software Development Engineer (SDE) | B.Tech CSE ’26',
    location: 'LNCT group of colleges, Bhopal',
    bio: Final-year B.Tech CSE student at LNCT, Bhopal (’26). Passionate about building scalable web and AI-powered applications that solve real-world problems. Proficient in Java, Python, JavaScript, ReactJS, Node.js, and databases. Experienced in GenAI apps, LLMs, RAG, Kubernetes, and BigQuery ML.,
  });
  const [projects, setProjects] = useState([
    {
      name: 'Personal Portfolio Website',
      desc: Developed a modern, responsive portfolio to showcase projects, skills and achievements. Built with React + Tailwind. Includes dynamic project cards, smooth animations and a contact section for recruiters. Deployed live.,
      link: ''
    },
    {
      name: 'Spotify Clone',
      desc: A responsive front-end music player built during learning phase using HTML, CSS and JavaScript. Implements playback controls (play/pause/next), responsive UI and demonstrates front-end architecture.,
      link: ''
    }
  ]);
  const [skills, setSkills] = useState([
    'Java','Python','JavaScript','ReactJS','Node.js','REST APIs','SQL','MongoDB','Kubernetes','LLMs','RAG','BigQuery ML','DSA','GenAI'
  ]);
  return (
    <div className={min-h-screen }>
      <Navbar darkMode={dark} onToggle={()=>setDark(!dark)} />
      <main className='container py-8'>
        <section className='grid md:grid-cols-3 gap-8 items-center'>
          <div className='col-span-1 flex justify-center'>
            <EditableImage
              src={profile.photo}
              alt={profile.name}
              onChange={(val)=> setProfile({...profile, photo: val})}
            />
          </div>
          <div className='md:col-span-2'>
            <motion.h1 initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className='text-4xl font-bold text-[color:var(--accent)]'>
              <EditableSection value={profile.name} onChange={(v)=>setProfile({...profile, name:v})} />
            </motion.h1>
            <p className='mt-3 text-gray-400'>
              <EditableSection value={profile.title} onChange={(v)=>setProfile({...profile, title:v})} />
            </p>
            <div className='mt-3 text-sm text-gray-400'>
              <EditableSection value={profile.location} onChange={(v)=>setProfile({...profile, location:v})} />
            </div>
            <div className='mt-6'>
              <EditableSection textarea={true} value={profile.bio} onChange={(v)=>setProfile({...profile, bio:v})} />
            </div>
            <div className='mt-6 flex gap-3 flex-wrap'>
              {skills.map((s,i)=> <span key={i} className='px-3 py-1 rounded-full border border-gray-700 text-sm'>{s}</span>)}
            </div>
          </div>
        </section>
        <section id='projects' className='mt-12'>
          <h2 className='text-2xl font-semibold mb-4 text-[color:var(--accent)]'>Projects</h2>
          <div className='grid md:grid-cols-2 gap-6'>
            {projects.map((p,i)=> (
              <article key={i} className='p-4 rounded-xl bg-[#0c1620] border border-gray-800'>
                <h3 className='font-semibold text-lg'>
                  <EditableSection value={p.name} onChange={(v)=>{ const ps=[...projects]; ps[i].name=v; setProjects(ps); }} />
                </h3>
                <p className='text-gray-400 mt-2'>
                  <EditableSection textarea={true} value={p.desc} onChange={(v)=>{ const ps=[...projects]; ps[i].desc=v; setProjects(ps); }} />
                </p>
              </article>
            ))}
          </div>
        </section>
        <section id='contact' className='mt-12 mb-12'>
          <h2 className='text-2xl font-semibold mb-4 text-[color:var(--accent)]'>Contact</h2>
          <div className='grid md:grid-cols-2 gap-4 items-center'>
            <div>
              <EditableSection value='mansoori280904@gmail.com' onChange={()=>{}} />
              <div className='mt-4 text-sm text-gray-400'>
                Connect: <a className='text-[color:var(--accent)]' href='https://github.com/amaan-mansoori' target='_blank' rel='noreferrer'>GitHub</a> • <a className='text-[color:var(--accent)]' href='https://www.linkedin.com/in/amaan-mansoori-01b451285/' target='_blank' rel='noreferrer'>LinkedIn</a>
              </div>
            </div>
            <div className='flex gap-3'>
              <button className='px-4 py-2 rounded bg-[color:var(--accent)] text-black'>Download Resume (Add file later)</button>
              <button className='px-4 py-2 rounded border border-gray-700'>Edit Mode: Double-click text to edit</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
