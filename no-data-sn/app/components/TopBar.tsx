'use client'

import { useState } from 'react'

function getShift(hour: number): string {
  if (hour >= 8 && hour < 16) return 'A'
  if (hour >= 16 && hour < 24) return 'B'
  return 'C'
}

export default function TopBar() {
  const [hasNotif] = useState(true)

  const now = new Date()
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' })
  const dateStr = now
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
  const shift = getShift(now.getHours())

  return (
    <header
      className="flex items-center justify-between px-7 py-4 shrink-0"
      style={{ background: 'transparent' }}
    >
      {/* Left — date & shift */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-medium text-gray-400 tracking-widest">{dayName},</span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">{dateStr}</span>
        </div>
        <div className="h-6 w-px bg-gray-200" />
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] font-medium text-gray-400 tracking-widest">Shift</span>
          <span className="text-sm font-medium text-gray-500">{shift}</span>
        </div>
      </div>

      {/* Right — notification + user */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button className="relative w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {hasNotif && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>

        {/* User chip */}
        <div className="flex items-center gap-2.5 bg-white rounded-full pl-4 pr-4 py-2 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">AR</span>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-gray-800">Areerat</p>
            <p className="text-[10px] text-gray-400">Operator</p>
          </div>
          <svg className="w-3 h-3 text-gray-400 ml-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </header>
  )
}
