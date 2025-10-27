'use client';
import React, { useEffect, useState } from 'react';
export default function EditableSection({ value: initial = '', onChange, className = '', placeholder = '', textarea = false }:
  { value?: string, onChange?: (v:string)=>void, className?: string, placeholder?: string, textarea?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(initial);
  useEffect(()=>{ setValue(initial); }, [initial]);
  return (
    <div className={className}>
      {editing ? (
        textarea ? (
          <>
            <textarea value={value} onChange={(e)=>setValue(e.target.value)} rows={4}
              className='w-full p-2 rounded bg-[#0b1220] border border-gray-700 text-gray-200' />
            <div className='mt-2 flex gap-2'>
              <button onClick={() => { setEditing(false); if (onChange) onChange(value); }} className='px-3 py-1 inline-flex items-center gap-2 rounded bg-[color:var(--accent)] text-black'>Save</button>
              <button onClick={() => { setValue(initial); setEditing(false); }} className='px-3 py-1 bg-gray-700 rounded'>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <input value={value} onChange={(e)=>setValue(e.target.value)}
              className='w-full p-2 rounded bg-[#0b1220] border border-gray-700 text-gray-200' placeholder={placeholder} />
            <div className='mt-2 flex gap-2'>
              <button onClick={() => { setEditing(false); if (onChange) onChange(value); }} className='px-3 py-1 inline-flex items-center gap-2 rounded bg-[color:var(--accent)] text-black'>Save</button>
              <button onClick={() => { setValue(initial); setEditing(false); }} className='px-3 py-1 bg-gray-700 rounded'>Cancel</button>
            </div>
          </>
        )
      ) : (
        <div onDoubleClick={() => setEditing(true)} className='cursor-text'>
          {value || <span className='text-gray-500'>{placeholder}</span>}
        </div>
      )}
    </div>
  );
}
