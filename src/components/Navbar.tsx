'use client';
import React from 'react';
type Props = {
  darkMode: boolean;
  onToggle: () => void;
}
export default function Navbar({ darkMode, onToggle }: Props) {
  return (
    <header className='w-full border-b border-gray-800 py-4 mb-8'>
      <div className='container flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-full bg-[color:var(--accent)]' />
          <span className='font-semibold text-lg'>Amaan Mansoori</span>
        </div>
        <div className='flex items-center gap-4'>
          <nav className='hidden md:flex gap-6 text-sm text-gray-400'>
            <a href='#about' className='hover:text-white'>About</a>
            <a href='#projects' className='hover:text-white'>Projects</a>
            <a href='#contact' className='hover:text-white'>Contact</a>
          </nav>
          <button onClick={onToggle} className='px-3 py-1 rounded bg-gray-800 border border-gray-700'>
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  );
}
