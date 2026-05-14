'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navSections = [
  {
    section: 'PRODUCTION',
    items: [
      {
        href: '/record-sheet',
        label: 'Record Sheet',
        icon: (
          <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h10" />
          </svg>
        ),
      },
      {
        href: '/pallet-view',
        label: 'Pallet View',
        icon: (
          <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        ),
      },
    ],
  },
  {
    section: 'INSPECTION',
    items: [
      {
        href: '/scan-match',
        label: 'Scan & Match',
        icon: (
          <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
            <rect x="7" y="7" width="4" height="4" rx="0.5" />
            <rect x="13" y="7" width="4" height="4" rx="0.5" />
            <rect x="7" y="13" width="4" height="4" rx="0.5" />
            <path strokeLinecap="round" d="M13 15h4M15 13v4" />
          </svg>
        ),
      },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(true)

  return (
    <aside
      className={`
        flex flex-col h-screen sticky top-0 shrink-0 transition-all duration-300 ease-in-out
        ${expanded ? 'w-52' : 'w-[72px]'}
      `}
      style={{ background: 'transparent' }}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 pt-6 pb-4 ${!expanded ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <circle cx="5" cy="5" r="1.5" />
            <circle cx="10" cy="5" r="1.5" />
            <circle cx="15" cy="5" r="1.5" />
            <circle cx="5" cy="10" r="1.5" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="15" cy="10" r="1.5" />
            <circle cx="5" cy="15" r="1.5" />
            <circle cx="10" cy="15" r="1.5" />
            <circle cx="15" cy="15" r="1.5" />
          </svg>
        </div>
        {expanded && (
          <span className="font-semibold text-gray-900 text-sm whitespace-nowrap overflow-hidden">
            No Data S/N
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className={`flex-1 py-2 overflow-y-auto overflow-x-hidden ${expanded ? 'px-3' : 'px-2'}`}>
        {navSections.map(({ section, items }) => (
          <div key={section} className="mb-4">
            {expanded && (
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-1">
                {section}
              </p>
            )}
            {!expanded && <div className="h-3" />}
            <ul className="space-y-0.5">
              {items.map(({ href, label, icon }) => {
                const isActive = pathname === href
                return (
                  <li key={href}>
                    {expanded ? (
                      <Link
                        href={href}
                        className={`
                          group flex items-center gap-3 px-3 py-2.5 rounded-4xl text-sm font-medium transition-all duration-150
                          ${isActive
                            ? 'bg-black text-white'
                            : 'text-gray-500 hover:bg-black/8 hover:text-gray-900'
                          }
                        `}
                      >
                        <span className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-700'}>
                          {icon}
                        </span>
                        <span className="truncate">{label}</span>
                      </Link>
                    ) : (
                      <Link
                        href={href}
                        title={label}
                        className={`
                          group flex items-center justify-center w-10 h-10 rounded-full mx-auto transition-all duration-150
                          ${isActive
                            ? 'bg-black text-white'
                            : 'text-gray-400 hover:bg-black/8 hover:text-gray-900'
                          }
                        `}
                      >
                        <span className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-700'}>
                          {icon}
                        </span>
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom: Toggle button */}
      <div className={`pb-5 flex flex-col ${expanded ? 'px-3' : 'px-2'}`}>
        <div className={`flex ${expanded ? 'justify-start px-1' : 'justify-center'}`}>
          <button
            onClick={() => setExpanded((v) => !v)}
            title={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
            className="w-9 h-9 rounded-full bg-white shadow-sm border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-colors"
          >
            {expanded ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </aside>
  )
}
