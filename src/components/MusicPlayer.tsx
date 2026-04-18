import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'SYS.REQ_01.mp3', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEURAL_NET_V2.mp3', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 3, title: 'VOID_WALKER_AI.ogg', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(console.error);
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => setCurrentTrackIndex((i) => (i + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);

  const track = TRACKS[currentTrackIndex];

  return (
    <footer className="h-[80px] bg-[var(--color-bg-surface)] border-t border-[var(--color-border-glow)] px-[20px] md:px-[40px] flex items-center justify-between shrink-0 w-full z-30">
      <audio ref={audioRef} src={track.src} onEnded={handleNext} />
      
      {/* Track Info (Left - hide on mobile to save space) */}
      <div className="hidden md:flex items-center gap-[12px] w-1/3">
         <div className="w-[40px] h-[40px] bg-[#222] rounded-[4px] flex items-center justify-center text-[10px] text-[var(--color-neon-pink)] shrink-0">
           AI
         </div>
         <div className="flex-1 overflow-hidden">
           <div className="text-[0.85rem] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">{track.title}</div>
           <div className="text-[0.7rem] text-[var(--color-text-dim)]">Active Stream</div>
         </div>
      </div>
      
      {/* Playback Controls (Center) */}
      <div className="flex items-center justify-center gap-[25px] flex-1 md:w-1/3">
         <button onClick={handlePrev} className="text-[var(--color-text-bright)] bg-transparent border-none cursor-pointer flex items-center justify-center hover:text-[var(--color-neon-cyan)] transition-colors">
           <SkipBack size={24} />
         </button>
         <button onClick={handlePlayPause} className="w-[45px] h-[45px] bg-[var(--color-text-bright)] text-[var(--color-bg-base)] border-none rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
           {isPlaying ? <Pause size={24} className="fill-current" /> : <Play size={24} className="fill-current ml-1" />}
         </button>
         <button onClick={handleNext} className="text-[var(--color-text-bright)] bg-transparent border-none cursor-pointer flex items-center justify-center hover:text-[var(--color-neon-cyan)] transition-colors">
           <SkipForward size={24} />
         </button>
      </div>

      {/* Volume/Progress (Right) */}
      <div className="hidden md:flex justify-end items-center gap-[20px] w-1/3">
         {/* Progress Line */}
         <div className="flex-1 max-w-[150px] lg:max-w-[200px] flex flex-col justify-center">
           <div className="h-[4px] bg-[#333] rounded-[2px] relative w-full">
             <div className="absolute left-0 top-0 h-full bg-[var(--color-neon-cyan)] shadow-[0_0_10px_var(--color-neon-cyan)] rounded-[2px]" style={{width: '45%'}} />
           </div>
           <div className="flex justify-between mt-[8px] text-[0.65rem] text-[var(--color-text-dim)] font-mono">
             <span>01:42</span>
             <span>03:15</span>
           </div>
         </div>
         {/* Volume Line */}
         <div className="w-[80px] lg:w-[120px] flex items-center gap-[10px]">
           <Volume2 size={16} className="text-[var(--color-text-dim)] shrink-0" />
           <div className="h-[4px] flex-1 bg-[#333] rounded-[2px] relative">
             <div className="absolute left-0 top-0 h-full bg-[var(--color-text-dim)] rounded-[2px]" style={{width: '70%'}} />
           </div>
         </div>
      </div>
    </footer>
  );
}
