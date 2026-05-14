'use client'

import { useState } from 'react'

type Status = 'Sent' | 'Waiting'

interface Record {
  id: number
  date: string
  assyNo: string
  serialNo: string
  defectMode: string
  process: string
  recordBy: string
  remark: string
  status: Status
}

const ALL_RECORDS: Record[] = [
  { id: 1,  date: '23/12/25', assyNo: 'TG252100-5280', serialNo: 'XXXXX',  defectMode: 'Leak NG', process: 'Leak test', recordBy: 'Thanyarat', remark: 'ตัวอย่าง', status: 'Sent' },
  { id: 2,  date: '31/3/26',  assyNo: 'TG252100-2551', serialNo: 'JD269D', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1788819', status: 'Sent' },
  { id: 3,  date: '31/3/26',  assyNo: 'TG252100-2551', serialNo: 'JD26KP', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1788704', status: 'Sent' },
  { id: 4,  date: '31/3/26',  assyNo: 'TG252100-6250', serialNo: 'JD27HZ', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1786286', status: 'Waiting' },
  { id: 5,  date: '31/3/26',  assyNo: 'TG252100-6250', serialNo: 'JD27ME', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1786289', status: 'Waiting' },
  { id: 6,  date: '31/3/26',  assyNo: 'TG252100-2720', serialNo: 'JD2824', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1788721', status: 'Waiting' },
  { id: 7,  date: '31/3/26',  assyNo: 'TG252100-2720', serialNo: 'JD288T', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1788604', status: 'Waiting' },
  { id: 8,  date: '1/4/26',   assyNo: 'TG252100-3310', serialNo: 'KA001A', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789001', status: 'Waiting' },
  { id: 9,  date: '1/4/26',   assyNo: 'TG252100-3310', serialNo: 'KA002B', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789002', status: 'Waiting' },
  { id: 10, date: '1/4/26',   assyNo: 'TG252100-4410', serialNo: 'KA003C', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Thanyarat', remark: '1789003', status: 'Waiting' },
  { id: 11, date: '2/4/26',   assyNo: 'TG252100-4410', serialNo: 'KB011X', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Thanyarat', remark: '1789101', status: 'Sent' },
  { id: 12, date: '2/4/26',   assyNo: 'TG252100-5500', serialNo: 'KB012Y', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Thanyarat', remark: '1789102', status: 'Sent' },
  { id: 13, date: '2/4/26',   assyNo: 'TG252100-5500', serialNo: 'KB013Z', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Thanyarat', remark: '1789103', status: 'Sent' },
  { id: 14, date: '3/4/26',   assyNo: 'TG252100-6600', serialNo: 'LC020A', defectMode: 'Leak NG', process: 'Leak test', recordBy: 'Areerat',   remark: '1789201', status: 'Sent' },
  { id: 15, date: '3/4/26',   assyNo: 'TG252100-6600', serialNo: 'LC021B', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789202', status: 'Sent' },
  { id: 16, date: '3/4/26',   assyNo: 'TG252100-7700', serialNo: 'LC022C', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789203', status: 'Sent' },
  { id: 17, date: '4/4/26',   assyNo: 'TG252100-7700', serialNo: 'MD030A', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789301', status: 'Sent' },
  { id: 18, date: '4/4/26',   assyNo: 'TG252100-8800', serialNo: 'MD031B', defectMode: 'Leak NG',      process: 'Leak test', recordBy: 'Areerat',   remark: '1789302', status: 'Sent' },
]

const PAGE_SIZE = 7

export default function RecordSheetPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = ALL_RECORDS.filter(
    (r) =>
      r.serialNo.toLowerCase().includes(search.toLowerCase()) ||
      r.assyNo.toLowerCase().includes(search.toLowerCase()),
  )

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const totalCount = ALL_RECORDS.length
  const waitingCount = ALL_RECORDS.filter((r) => r.status === 'Waiting').length
  const sentCount = ALL_RECORDS.filter((r) => r.status === 'Sent').length

  function handleSearch(val: string) {
    setSearch(val)
    setPage(1)
  }

  return (
    <div className="min-h-full p-6 flex flex-col gap-3">

      {/* Page title */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Record Sheet</h1>
        <button className="px-4 py-1.5 bg-white rounded-xl text-sm text-gray-600 hover:bg-gray-50 shadow-sm border border-gray-200 transition-colors">
          Export Excel
        </button>
      </div>

      {/* Stats + Record details — single row */}
      <div className="grid grid-cols-6 gap-3">

        {/* Stat: Total */}
        <div className="bg-white rounded-3xl shadow-sm flex flex-col items-center justify-between text-center px-4 py-5">
          <p className="text-[11px] text-gray-400">Total No Data S/N</p>
          <p className="text-4xl font-bold text-black">{totalCount}</p>
          <span />
        </div>
        {/* Stat: Waiting */}
        <div className="bg-white rounded-3xl shadow-sm flex flex-col items-center justify-between text-center px-4 py-5">
          <p className="text-[11px] text-gray-400">Waiting</p>
          <p className="text-4xl font-bold text-amber-500">{waitingCount}</p>
          <span />
        </div>
        {/* Stat: Sent */}
        <div className="bg-white rounded-3xl shadow-sm flex flex-col items-center justify-between text-center px-4 py-5">
          <p className="text-[11px] text-gray-400">Sent</p>
          <p className="text-4xl font-bold text-blue-500">{sentCount}</p>
          <span />
        </div>

        {/* Card: Period */}
        <div className="bg-white rounded-3xl px-4 py-3 shadow-sm">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Period</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {[
              { label: 'Year',  value: '2026'  },
              { label: 'Month', value: 'March' },
              { label: 'Day',   value: '31'    },
              { label: 'Shift', value: 'A'     },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[9px] text-gray-400">{label}</p>
                <p className="text-xs font-semibold text-gray-800">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Card: Production */}
        <div className="bg-white rounded-3xl px-4 py-3 shadow-sm">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Production</p>
          <div className="flex flex-col gap-1.5">
            {[
              { label: 'Section',  value: 'Airbag sensor' },
              { label: 'Line',     value: '3'             },
              { label: 'Operator', value: 'Areerat'       },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-2">
                <p className="text-[9px] text-gray-400 shrink-0">{label}</p>
                <p className="text-xs font-semibold text-gray-800 truncate">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Card: Part */}
        <div className="bg-white rounded-3xl px-4 py-3 shadow-sm">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Part</p>
          <div className="flex flex-col gap-1.5">
            {[
              { label: 'Process',  value: 'Lot control' },
              { label: 'Part name',value: 'All'         },
              { label: 'Part no.', value: 'All'         },
              { label: 'Model',    value: 'All'         },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-2">
                <p className="text-[9px] text-gray-400 shrink-0">{label}</p>
                <p className="text-xs font-semibold text-gray-800">{value}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Table card */}
      <div className="bg-white rounded-3xl shadow-sm flex flex-col overflow-hidden">
        {/* Table header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4">
          <h2 className="text-base font-medium text-gray-800">No Data Serial Number List</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search S/N or Assy no."
                className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:border-gray-400 w-56 text-gray-700 placeholder-gray-300 bg-gray-50 focus:bg-white transition-colors"
              />
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">{filtered.length} records</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto px-6">
          <table className="w-full text-sm border-separate" style={{ borderSpacing: '0 6px' }}>
            <thead>
              <tr>
                {['ID', 'Date', 'Assy no.', 'Serial no.', 'Defect mode', 'Process', 'Record by', 'Remark', 'Status'].map(
                  (col) => (
                    <th key={col} className="text-left py-1 pr-6 text-xs font-semibold text-gray-400 whitespace-nowrap">
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {paginated.map((row) => (
                <tr key={row.id} className="group">
                  <td className="py-3.5 pl-4 pr-6 text-gray-400 text-xs font-medium rounded-l-3xl bg-gray-100 group-hover:bg-gray-200/70 transition-colors">
                    {String(row.id).padStart(2, '0')}
                  </td>
                  <td className="py-3.5 pr-6 text-gray-500 whitespace-nowrap text-xs bg-gray-100 group-hover:bg-gray-200/70 transition-colors">{row.date}</td>
                  <td className="py-3.5 pr-6 text-gray-600 whitespace-nowrap text-xs bg-gray-100 group-hover:bg-gray-200/70 transition-colors">{row.assyNo}</td>
                  <td className="py-3.5 pr-6 bg-gray-100 group-hover:bg-gray-200/70 transition-colors">
                    <span className="font-semibold text-gray-900">{row.serialNo}</span>
                  </td>
                  <td className="py-3.5 pr-6 bg-gray-100 group-hover:bg-gray-200/70 transition-colors">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        row.defectMode === 'Leak NG +999'
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-red-100 text-red-500'
                      }`}
                    >
                      {row.defectMode}
                    </span>
                  </td>
                  <td className="py-3.5 pr-6 text-gray-500 text-xs bg-gray-100 group-hover:bg-gray-200/70 transition-colors">{row.process}</td>
                  <td className="py-3.5 pr-6 font-medium text-gray-700 text-xs bg-gray-100 group-hover:bg-gray-200/70 transition-colors">{row.recordBy}</td>
                  <td className="py-3.5 pr-6 text-gray-400 text-xs bg-gray-100 group-hover:bg-gray-200/70 transition-colors">{row.remark}</td>
                  <td className="py-3.5 pr-4 rounded-r-3xl bg-gray-100 group-hover:bg-gray-200/70 transition-colors">
                    <span
                      className={`text-xs font-semibold ${
                        row.status === 'Sent' ? 'text-blue-500' : 'text-amber-500'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 mt-1">
          <span className="text-xs text-gray-400">
            Showing {paginated.length} of {filtered.length} records
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="text-xs text-gray-500 px-2">
              Page {page} / {totalPages || 1}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
