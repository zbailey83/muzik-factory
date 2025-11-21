import React, { useState, useEffect, useRef } from 'react';
import { MediaItem, MediaType } from './types';
import { TechCard } from './components/ui/TechCard';
import { TechButton } from './components/ui/TechButton';
import { MediaPlayer } from './components/MediaPlayer';
import { 
  Plus, 
  Upload, 
  Youtube, 
  Play, 
  Music, 
  Video, 
  Trash2, 
  Search, 
  Activity,
  Maximize2,
  Monitor
} from 'lucide-react';

export default function App() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [youtubeInput, setYoutubeInput] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize with a sample track if empty (optional, good for demo)
  useEffect(() => {
     // We could load from localstorage here for persistent YouTube links
     const saved = localStorage.getItem('redacted_muzik_items');
     if (saved) {
         try {
             const parsed = JSON.parse(saved);
             // Filter out local files as their blobs are invalid after refresh
             const youtubeOnly = parsed.filter((i: MediaItem) => i.type === MediaType.YOUTUBE);
             setItems(youtubeOnly);
         } catch (e) {
             console.error("Failed to load saved items");
         }
     }
  }, []);

  // Save YouTube links to localStorage
  useEffect(() => {
      const youtubeItems = items.filter(i => i.type === MediaType.YOUTUBE);
      localStorage.setItem('redacted_muzik_items', JSON.stringify(youtubeItems));
  }, [items]);

  const handleAddYouTube = () => {
    if (!youtubeInput) return;
    
    // Basic ID extraction for validation
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = youtubeInput.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;

    if (!id) {
        alert("Invalid YouTube URL");
        return;
    }

    const newItem: MediaItem = {
      id: crypto.randomUUID(),
      type: MediaType.YOUTUBE,
      url: youtubeInput,
      title: `YouTube Transmission ${id.substring(0, 4)}...`, // In a real app, fetch title via API
      dateAdded: Date.now(),
    };

    setItems(prev => [newItem, ...prev]);
    setYoutubeInput('');
    if (!activeItem) setActiveItem(newItem);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/');
    const isAudio = file.type.startsWith('audio/');

    if (!isVideo && !isAudio) {
      alert("INVALID FILE PROTOCOL. AUDIO OR VIDEO REQUIRED.");
      return;
    }

    const url = URL.createObjectURL(file);
    
    const newItem: MediaItem = {
      id: crypto.randomUUID(),
      type: isVideo ? MediaType.LOCAL_VIDEO : MediaType.LOCAL_AUDIO,
      url,
      title: file.name,
      fileName: file.name,
      dateAdded: Date.now()
    };

    setItems(prev => [newItem, ...prev]);
    if (!activeItem) setActiveItem(newItem);
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const itemToDelete = items.find(i => i.id === id);
    if (itemToDelete?.type !== MediaType.YOUTUBE && itemToDelete?.url) {
        URL.revokeObjectURL(itemToDelete.url); // Cleanup memory
    }
    
    setItems(prev => prev.filter(item => item.id !== id));
    if (activeItem?.id === id) {
      setActiveItem(null);
    }
  };

  return (
    <div className="min-h-screen bg-background-app text-tech-primary font-sans selection:bg-tech-accent selection:text-white overflow-x-hidden">
      
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 bg-tech-grid opacity-20 pointer-events-none" />

      {/* Main Header */}
      <header className="relative z-10 border-b border-tech-border bg-background-app/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-tech-accent flex items-center justify-center rounded animate-pulse-glow">
              <Activity className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-mono font-bold text-xl tracking-tight leading-none">
                REDACTED <span className="text-tech-secondary">MUZIK FACTORY</span>
              </h1>
              <p className="text-xs font-mono text-tech-secondary tracking-widest">SYS.VER.2.0.4 // ONLINE</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-tech-secondary">
            <div className="flex items-center gap-2 px-3 py-1 border border-zinc-800 rounded bg-zinc-900/50">
              <span className="w-2 h-2 rounded-full bg-tech-success animate-pulse"></span>
              NETWORK: SECURE
            </div>
            <div className="flex items-center gap-2 px-3 py-1 border border-zinc-800 rounded bg-zinc-900/50">
              <Monitor className="w-3 h-3" />
              ARTIFACT_ID: {activeItem ? activeItem.id.substring(0, 8) : 'NULL'}
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto p-6 space-y-8">
        
        {/* Top Section: Player & Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Stage (Player) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
                <h2 className="font-mono text-sm text-tech-secondary flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    PRIMARY_OUTPUT
                </h2>
                {activeItem && (
                    <span className="font-mono text-xs text-tech-accent border border-tech-accent/30 px-2 py-0.5 rounded bg-tech-accent/10">
                        PLAYING: {activeItem.type}
                    </span>
                )}
            </div>
            <TechCard className="aspect-video w-full bg-black flex flex-col" noPadding>
              {activeItem ? (
                <MediaPlayer item={activeItem} autoPlay={true} />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-zinc-700 gap-4">
                  <Activity className="w-16 h-16 opacity-20" />
                  <p className="font-mono text-sm tracking-widest">AWAITING INPUT SIGNAL...</p>
                </div>
              )}
            </TechCard>
            
            {/* Now Playing Info */}
            {activeItem && (
                <TechCard className="p-4 bg-zinc-900/40">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-bold font-mono truncate pr-8">{activeItem.title}</h3>
                            <p className="text-xs text-tech-secondary font-mono mt-1">
                                ID: {activeItem.id} // FORMAT: {activeItem.type}
                            </p>
                        </div>
                        <div className="flex gap-2">
                           {/* Additional controls could go here */}
                        </div>
                    </div>
                </TechCard>
            )}
          </div>

          {/* Sidebar: Input Controls */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Input Panel */}
            <TechCard className="bg-zinc-900/20">
              <h3 className="font-mono text-sm font-bold mb-4 text-tech-secondary border-b border-zinc-800 pb-2">
                INGEST_MEDIA
              </h3>
              
              <div className="space-y-6">
                {/* YouTube Input */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-tech-secondary">YOUTUBE_LINK_BUFFER</label>
                    <div className={`flex items-center gap-0 border transition-colors rounded-md overflow-hidden ${isInputFocused ? 'border-tech-accent ring-1 ring-tech-accent/50' : 'border-tech-border bg-background-app'}`}>
                        <div className="pl-3 text-zinc-500">
                            <Youtube className="w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            placeholder="Paste URL..."
                            value={youtubeInput}
                            onChange={(e) => setYoutubeInput(e.target.value)}
                            onFocus={() => setIsInputFocused(true)}
                            onBlur={() => setIsInputFocused(false)}
                            className="flex-1 bg-transparent border-none text-sm px-3 py-2 focus:ring-0 placeholder:text-zinc-700 font-mono"
                        />
                        <button 
                            onClick={handleAddYouTube}
                            disabled={!youtubeInput}
                            className="bg-zinc-800 hover:bg-tech-accent text-white px-3 py-2 border-l border-zinc-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-zinc-800"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="px-2 bg-[#131315] text-xs text-zinc-600 font-mono">OR</span>
                    </div>
                </div>

                {/* Local File Input */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-tech-secondary">LOCAL_FILE_SYSTEM</label>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept="audio/*,video/*"
                        className="hidden"
                    />
                    <TechButton 
                        variant="secondary" 
                        className="w-full"
                        onClick={() => fileInputRef.current?.click()}
                        icon={<Upload className="w-4 h-4" />}
                    >
                        UPLOAD_BINARY_DATA
                    </TechButton>
                </div>
              </div>
            </TechCard>

             {/* Stats Panel (Decorative) */}
             <TechCard className="bg-zinc-900/20 p-4 opacity-60 pointer-events-none">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-[10px] font-mono text-zinc-500">SYSTEM_LOAD</div>
                        <div className="text-xl font-mono text-tech-accent font-bold">12%</div>
                    </div>
                    <div>
                        <div className="text-[10px] font-mono text-zinc-500">ITEMS_CACHED</div>
                        <div className="text-xl font-mono text-tech-primary font-bold">{items.length}</div>
                    </div>
                </div>
             </TechCard>
          </div>
        </div>

        {/* Bottom Section: Gallery Grid */}
        <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <h2 className="font-mono text-sm font-bold flex items-center gap-2">
                    <Search className="w-4 h-4 text-tech-accent" />
                    MEDIA_DATABASE_INDEX
                </h2>
                <span className="text-xs font-mono text-zinc-600">TOTAL_RECORDS: {items.length}</span>
            </div>
            
            {items.length === 0 ? (
                 <div className="py-20 flex flex-col items-center justify-center text-zinc-700 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20">
                    <div className="w-16 h-16 mb-4 rounded-full bg-zinc-900 flex items-center justify-center">
                        <Music className="w-8 h-8 opacity-20" />
                    </div>
                    <p className="font-mono text-sm">DATABASE EMPTY</p>
                    <p className="text-xs mt-2 max-w-xs text-center opacity-50">Upload local files or add YouTube links to populate the grid.</p>
                 </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {items.map((item) => (
                        <TechCard 
                            key={item.id} 
                            active={activeItem?.id === item.id}
                            className="group hover:-translate-y-1 hover:shadow-lg hover:shadow-black/50"
                            onClick={() => setActiveItem(item)}
                            noPadding
                        >
                            <div className="p-4 flex flex-col h-full">
                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <div className={`p-2 rounded-md ${activeItem?.id === item.id ? 'bg-tech-accent text-white' : 'bg-zinc-800 text-zinc-400 group-hover:text-white'}`}>
                                        {item.type === MediaType.YOUTUBE ? <Youtube className="w-5 h-5" /> : 
                                         item.type === MediaType.LOCAL_VIDEO ? <Video className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                                    </div>
                                    <button 
                                        onClick={(e) => handleDelete(e, item.id)}
                                        className="p-1.5 text-zinc-600 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                                        title="Purge Record"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm line-clamp-2 mb-1 leading-tight">{item.title}</h4>
                                    <p className="text-[10px] font-mono text-zinc-500">
                                        ADDED: {new Date(item.dateAdded).toLocaleDateString()}
                                    </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-dashed border-zinc-800 flex items-center justify-between">
                                    <span className="text-[10px] font-mono text-tech-accent/70">
                                        {item.type.replace('_', ' ')}
                                    </span>
                                    {activeItem?.id === item.id && (
                                        <div className="flex items-center gap-1">
                                            <span className="w-1 h-3 bg-tech-accent animate-[pulse_0.5s_ease-in-out_infinite]"></span>
                                            <span className="w-1 h-4 bg-tech-accent animate-[pulse_0.7s_ease-in-out_infinite]"></span>
                                            <span className="w-1 h-2 bg-tech-accent animate-[pulse_0.6s_ease-in-out_infinite]"></span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </TechCard>
                    ))}
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
