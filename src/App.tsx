import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--color-bg-base)] text-[var(--color-text-bright)] overflow-hidden font-sans">
      
      <header className="h-[60px] px-10 flex items-center justify-between border-b border-[var(--color-border-glow)] bg-gradient-to-r from-[rgba(0,243,255,0.05)] to-transparent shrink-0">
        <div className="text-[1.2rem] font-[800] tracking-[2px] uppercase text-[var(--color-neon-cyan)] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
          Neo-Synth Snake
        </div>
        <div className="hidden md:flex gap-[20px] text-[0.75rem] uppercase tracking-[1px]">
          <div><span className="text-[var(--color-neon-pink)] mr-[5px]">System:</span> Online</div>
          <div><span className="text-[var(--color-neon-pink)] mr-[5px]">Level:</span> 04</div>
          <div><span className="text-[var(--color-neon-pink)] mr-[5px]">High Score:</span> 1,280</div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-[280px_1fr_280px] gap-[20px] p-[20px] bg-[radial-gradient(circle_at_center,#1a1a20_0%,#0a0a0c_100%)] overflow-hidden">
        {/* Left Sidebar */}
        <aside className="bg-[var(--color-bg-surface)] border border-[rgba(255,255,255,0.05)] rounded-[12px] p-[20px] flex flex-col gap-[15px] hidden md:flex overflow-y-auto">
          <div className="text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">
            Playlist
          </div>
          <div className="flex items-center gap-[12px] p-[12px] rounded-[8px] bg-[rgba(0,243,255,0.1)] border-l-[3px] border-[var(--color-neon-cyan)] cursor-pointer transition-colors duration-200">
            <div className="w-[40px] h-[40px] bg-[#222] rounded-[4px] flex items-center justify-center text-[10px] text-[var(--color-neon-pink)] shrink-0">
              AI
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-[0.85rem] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Electric Horizon</div>
              <div className="text-[0.7rem] text-[var(--color-text-dim)]">Synth-Gen Alpha</div>
            </div>
          </div>
          <div className="flex items-center gap-[12px] p-[12px] rounded-[8px] bg-[rgba(255,255,255,0.02)] cursor-pointer transition-colors duration-200 hover:bg-[rgba(255,255,255,0.05)]">
            <div className="w-[40px] h-[40px] bg-[#222] rounded-[4px] flex items-center justify-center text-[10px] text-[var(--color-neon-pink)] shrink-0">
              AI
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-[0.85rem] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Neon Drift</div>
              <div className="text-[0.7rem] text-[var(--color-text-dim)]">Digital Dreamer</div>
            </div>
          </div>
          <div className="flex items-center gap-[12px] p-[12px] rounded-[8px] bg-[rgba(255,255,255,0.02)] cursor-pointer transition-colors duration-200 hover:bg-[rgba(255,255,255,0.05)]">
            <div className="w-[40px] h-[40px] bg-[#222] rounded-[4px] flex items-center justify-center text-[10px] text-[var(--color-neon-pink)] shrink-0">
              AI
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-[0.85rem] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">Cyber Pulse</div>
              <div className="text-[0.7rem] text-[var(--color-text-dim)]">Neural Beat 01</div>
            </div>
          </div>
        </aside>

        {/* Center Area */}
        <section className="flex flex-col items-center justify-center relative min-h-0 w-full max-w-full overflow-hidden">
           <SnakeGame />
        </section>

        {/* Right Sidebar */}
        <aside className="bg-[var(--color-bg-surface)] border border-[rgba(255,255,255,0.05)] rounded-[12px] p-[20px] flex flex-col gap-[15px] hidden md:flex overflow-y-auto">
           <div className="text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">
            Game Stats
          </div>
          
          <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-[8px] p-[15px] mb-[15px]">
             <div className="text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">BPM Sync</div>
             <div className="text-[1.8rem] font-[800] font-mono text-[var(--color-neon-cyan)]">128</div>
          </div>

          <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-[8px] p-[15px]">
             <div className="text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">Network Latency</div>
             <div className="text-[1.8rem] font-[800] font-mono text-[var(--color-neon-cyan)]">24ms</div>
          </div>
          
          <div className="mt-auto text-[0.65rem] text-[var(--color-text-dim)] border border-dashed border-[rgba(255,255,255,0.1)] p-[10px] rounded-[4px] text-center">
            Use Arrow Keys to Move
          </div>
        </aside>
      </main>

      <MusicPlayer />
    </div>
  );
}
