import { useEffect } from 'react'

function TrailerModal({ isOpen, onClose, videoKey }) {
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-zinc-950 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/70 px-3 py-2 text-sm text-white transition hover:bg-black/90"
        >
          Close
        </button>

        {videoKey ? (
          <div className="aspect-video w-full bg-black">
            <iframe
              title="Movie trailer"
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=0`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="p-10 text-center text-white">
            <p className="text-lg font-semibold">Trailer unavailable</p>
            <p className="mt-2 text-sm text-slate-400">This title does not have a playable trailer right now.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TrailerModal
