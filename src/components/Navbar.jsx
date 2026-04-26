import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${isScrolled ? 'bg-black/90 shadow-2xl shadow-black/40' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-bold tracking-tight text-red-600">
          Netflix
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-sm text-slate-200">Browse</span>
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
            alt="Profile avatar"
            className="h-10 w-10 rounded-full border border-white/10 object-cover shadow-lg"
          />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
