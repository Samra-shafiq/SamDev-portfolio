import { useState, useRef } from "react";
import { Play, Info, Plus, ChevronRight, ChevronLeft, Volume2, VolumeX, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const CATEGORIES = [
  {
    title: "Trending Now",
    movies: [
      { id: 1, title: "Stranger Things", img: "https://picsum.photos/seed/stranger/400/600" },
      { id: 2, title: "The Witcher", img: "https://picsum.photos/seed/witcher/400/600" },
      { id: 3, title: "The Crown", img: "https://picsum.photos/seed/crown/400/600" },
      { id: 4, title: "Black Mirror", img: "https://picsum.photos/seed/mirror/400/600" },
      { id: 5, title: "Dark", img: "https://picsum.photos/seed/dark/400/600" },
      { id: 6, title: "Mindhunter", img: "https://picsum.photos/seed/mind/400/600" },
    ]
  },
  {
    title: "Action & Adventure",
    movies: [
      { id: 7, title: "Extraction", img: "https://picsum.photos/seed/action1/400/600" },
      { id: 8, title: "Old Guard", img: "https://picsum.photos/seed/action2/400/600" },
      { id: 9, title: "6 Underground", img: "https://picsum.photos/seed/action3/400/600" },
      { id: 10, title: "Red Notice", img: "https://picsum.photos/seed/action4/400/600" },
      { id: 11, title: "Gray Man", img: "https://picsum.photos/seed/action5/400/600" },
      { id: 12, title: "Triple Frontier", img: "https://picsum.photos/seed/action6/400/600" },
    ]
  },
  {
    title: "Sci-Fi Movies",
    movies: [
      { id: 13, title: "Inception", img: "https://picsum.photos/seed/scifi1/400/600" },
      { id: 14, title: "Interstellar", img: "https://picsum.photos/seed/scifi2/400/600" },
      { id: 15, title: "Arrival", img: "https://picsum.photos/seed/scifi3/400/600" },
      { id: 16, title: "Tenet", img: "https://picsum.photos/seed/scifi4/400/600" },
      { id: 17, title: "Dune", img: "https://picsum.photos/seed/scifi5/400/600" },
      { id: 18, title: "Blade Runner", img: "https://picsum.photos/seed/scifi6/400/600" },
    ]
  }
];

export default function NetflixDemo() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
  };

  if (isPlaying) {
    return (
      <div className="relative bg-black rounded-xl overflow-hidden aspect-video flex items-center justify-center group">
        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          className="w-full h-full object-cover"
          onEnded={handleClosePlayer}
        >
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button onClick={handleClosePlayer} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <RotateCcw className="h-8 w-8 text-white" />
              </button>
              <h3 className="text-2xl font-bold text-white">Big Buck Bunny</h3>
            </div>
            <button onClick={() => setIsMuted(!isMuted)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              {isMuted ? <VolumeX className="h-8 w-8 text-white" /> : <Volume2 className="h-8 w-8 text-white" />}
            </button>
          </div>
        </div>
        
        <button 
          onClick={handleClosePlayer}
          className="absolute top-8 right-8 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors"
        >
          <Plus className="h-8 w-8 rotate-45" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] text-white rounded-xl overflow-hidden shadow-2xl">
      {/* Hero Banner */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/banner/1200/600" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12 max-w-xl">
          <h2 className="text-6xl font-bold mb-6 tracking-tight">Interstellar</h2>
          <p className="text-lg text-gray-300 mb-8 line-clamp-3">
            A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={handlePlay}
              className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-white/80 transition-colors text-lg"
            >
              <Play className="h-6 w-6 fill-current" /> Play
            </button>
            <button className="flex items-center gap-2 bg-gray-500/50 text-white px-8 py-3 rounded font-bold hover:bg-gray-500/30 transition-colors text-lg">
              <Info className="h-6 w-6" /> More Info
            </button>
          </div>
        </div>
      </div>

      {/* Movie Rows */}
      <div className="p-12 space-y-12">
        {CATEGORIES.map((cat) => (
          <div key={cat.title}>
            <h3 className="text-2xl font-bold mb-6 text-gray-200">{cat.title}</h3>
            <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar scroll-smooth">
              {cat.movies.map((movie) => (
                <motion.div
                  key={movie.id}
                  className="relative flex-none w-56 aspect-[2/3] rounded-md overflow-hidden cursor-pointer"
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  onHoverStart={() => setHovered(movie.id)}
                  onHoverEnd={() => setHovered(null)}
                >
                  <img 
                    src={movie.img} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <AnimatePresence>
                    {hovered === movie.id && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-6 text-center"
                      >
                        <div className="flex gap-3 mb-4">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handlePlay(); }}
                            className="p-3 bg-white rounded-full text-black hover:bg-white/80 transition-colors"
                          >
                            <Play className="h-4 w-4 fill-current" />
                          </button>
                          <button className="p-3 border border-white rounded-full hover:bg-white/10 transition-colors">
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="text-sm font-bold">{movie.title}</div>
                        <div className="text-[10px] text-gray-400 mt-2">98% Match • 2h 49m</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
