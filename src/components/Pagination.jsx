export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null

  const prev = () => setPage(p => Math.max(1, p - 1))
  const next = () => setPage(p => Math.min(totalPages, p + 1))

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={prev} 
        disabled={page === 1} 
        className="px-2 py-1 border rounded text-slate-300 cursor-pointer hover:text-white"
      >
        Prev
      </button>
      <div className='text-white'>Page {page} / {totalPages}</div>
      <button 
        onClick={next} 
        disabled={page === totalPages} 
        className="px-2 py-1 border rounded text-slate-300 cursor-pointer hover:text-white"
      >
        Next
      </button>
    </div>
  )
}
