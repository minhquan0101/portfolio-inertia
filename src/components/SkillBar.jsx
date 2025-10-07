import React from 'react'
export default function SkillBar({ name, level=60 }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span><span>{level}%</span>
      </div>
      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded">
        <div className="h-2 bg-zinc-900 dark:bg-zinc-100 rounded" style={{width:`${level}%`}}/>
      </div>
    </div>
  )
}
