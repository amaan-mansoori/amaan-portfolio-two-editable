'use client';
import React, { useState, useEffect } from 'react';
type Props = {
  src?: string;
  alt?: string;
  size?: number;
  onChange?: (val: string) => void;
}
export default function EditableImage({ src = '', alt = 'Profile', size = 160, onChange }: Props) {
  const [value, setValue] = useState<string>(src || '');
  useEffect(() => { setValue(src || ''); }, [src]);
  return (
    <div className='flex flex-col items-center'>
      <img
        src={value || 'https://via.placeholder.com/300x300.png?text=Profile'}
        alt={alt}
        style={{ width: size, height: size }}
        className='rounded-full object-cover border-4 border-[color:var(--card)] shadow'
      />
      <input
        placeholder='Image URL (paste & press Save)'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className='mt-3 w-64 p-2 rounded bg-[#0b1220] border border-gray-700 text-gray-200'
      />
      <div className='mt-2'>
        <button className='px-3 py-1 btn' onClick={() => onChange && onChange(value)}>Save</button>
      </div>
    </div>
  );
}
