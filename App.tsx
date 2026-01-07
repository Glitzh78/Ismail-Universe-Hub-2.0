
import React, { useState, useMemo } from 'react';
import { CHARACTERS, TEAMS, SCENES, NOVEL_LORE } from './constants.tsx';
import { AspectRatio, GeneratedImage, Character, Team } from './types.ts';
import { generateNovelWallpaper } from './services/geminiService.ts';

const App: React.FC = () => {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(CHARACTERS[0].id);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState(SCENES[0].id);
  const [customDescription, setCustomDescription] = useState("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.LANDSCAPE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const lorePresets = [
    { label: "Pertempuran Sengit", text: "Sedang dalam pertempuran sengit dengan efek ledakan elemen di sekitar." },
    { label: "Fase 3: Raja Langit", text: "Mengeluarkan kekuatan penuh Fase 3, mata bercahaya, dan aura langit yang luar biasa." },
    { label: "Malam Berbintang", text: "Suasana malam hari dengan ribuan bintang dan cahaya bulan yang menerangi pulau melayang." },
    { label: "Latihan Pagi", text: "Suasana pagi hari yang tenang di jembatan putih akademi saat matahari terbit." },
  ];

  const categorizedCharacters = useMemo(() => {
    const groups: Record<string, Character[]> = {
      'Karakter Utama': [],
      'Mentor dan Tokoh Militer': [],
      'Musuh dan Antagonis': [],
      'Monster (Ras Jrub & Titan)': [],
      'Karakter Pendukung Lainnya': []
    };

    CHARACTERS.forEach(char => {
      let catKey = '';
      switch(char.category) {
        case 'Utama': catKey = 'Karakter Utama'; break;
        case 'Mentor & Militer': catKey = 'Mentor dan Tokoh Militer'; break;
        case 'Musuh': catKey = 'Musuh dan Antagonis'; break;
        case 'Monster': catKey = 'Monster (Ras Jrub & Titan)'; break;
        case 'Pendukung': catKey = 'Karakter Pendukung Lainnya'; break;
        default: catKey = 'Lainnya';
      }
      if (groups[catKey]) groups[catKey].push(char);
    });
    return groups;
  }, []);

  const handleCharSelect = (id: string) => {
    setSelectedCharId(id);
    setSelectedTeamId(null);
    setError(null);
  };

  const handleTeamSelect = (id: string) => {
    setSelectedTeamId(id);
    setSelectedCharId(null);
    setError(null);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const scene = SCENES.find(s => s.id === selectedScene)!;
      let subject = '';
      let details = '';
      let isTeam = false;

      if (selectedTeamId) {
        const team = TEAMS.find(t => t.id === selectedTeamId)!;
        subject = team.name;
        details = team.members.join(', ');
        isTeam = true;
      } else {
        const char = CHARACTERS.find(c => c.id === selectedCharId)!;
        subject = char.name;
        details = char.power;
      }
      
      const imageUrl = await generateNovelWallpaper(
        subject,
        details,
        scene.name,
        isTeam,
        aspectRatio,
        customDescription
      );

      const newImg: GeneratedImage = {
        id: Math.random().toString(36).substr(2, 9),
        url: imageUrl,
        prompt: `${subject} @ ${scene.name}`,
        timestamp: Date.now()
      };

      setCurrentImage(newImg);
      setHistory(prev => [newImg, ...prev].slice(0, 10));
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan saat membuat wallpaper.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen animate-gradient pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center shadow-xl shadow-sky-500/30">
              <i className="fas fa-moon text-white text-xl"></i>
            </div>
            <div>
              <h1 className="font-orbitron text-xl md:text-2xl font-bold tracking-tighter glow-text uppercase leading-none">
                Bulan Dan Langit
              </h1>
              <p className="text-[10px] text-sky-400 font-bold tracking-widest uppercase mt-1">AI Universe Visualizer</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Novel by</p>
              <p className="text-xs text-white font-orbitron">Arvio & Ghazi</p>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 lg:grid lg:grid-cols-12 lg:gap-8">
        
        {/* Sidebar Controls */}
        <aside className="lg:col-span-4 space-y-6">
          <section className="glass-panel p-6 rounded-3xl shadow-2xl border-white/10">
            <h2 className="text-lg font-orbitron font-bold mb-6 flex items-center justify-between">
              <span className="flex items-center gap-3">
                <i className="fas fa-scroll text-sky-400"></i> Lore Studio
              </span>
              <span className="text-[9px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full uppercase border border-green-500/30">Lore Accurate</span>
            </h2>
            
            <div className="space-y-6">
              {/* Target Selection */}
              <div>
                <label className="block text-[10px] font-black text-sky-300 uppercase tracking-widest mb-4">Pilih Subjek (Hanya Pria Berambut Hitam)</label>
                <div className="h-[350px] overflow-y-auto pr-2 space-y-6 scrollbar-thin scrollbar-thumb-sky-500/20">
                  
                  {/* Teams */}
                  <div className="space-y-3">
                    <h3 className="text-[11px] font-black text-white/40 uppercase tracking-tighter border-b border-white/5 pb-1 flex items-center gap-2">
                      <i className="fas fa-users-rays text-xs text-sky-500"></i> Pasukan Legendaris
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {TEAMS.map(team => (
                        <button
                          key={team.id}
                          onClick={() => handleTeamSelect(team.id)}
                          className={`p-4 rounded-2xl border text-left transition-all duration-300 group relative overflow-hidden ${
                            selectedTeamId === team.id 
                              ? `border-sky-500 bg-sky-500/10 ring-1 ring-sky-500`
                              : 'border-white/5 hover:border-white/20 bg-slate-900/40'
                          }`}
                        >
                          <div className="flex justify-between items-start relative z-10">
                            <div>
                              <span className={`font-bold text-sm block ${selectedTeamId === team.id ? 'text-white' : 'text-slate-300'}`}>
                                {team.name}
                              </span>
                              <span className="text-[10px] opacity-60 mt-1 line-clamp-1 font-medium italic">
                                {team.members.join(', ')}
                              </span>
                            </div>
                            {selectedTeamId === team.id && <i className="fas fa-circle-check text-sky-400 animate-pulse"></i>}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Character Categories */}
                  {(Object.entries(categorizedCharacters) as [string, Character[]][]).map(([catName, chars]) => (
                    chars.length > 0 && (
                      <div key={catName} className="space-y-3">
                        <h3 className="text-[11px] font-black text-white/40 uppercase tracking-tighter border-b border-white/5 pb-1">{catName}</h3>
                        <div className="grid grid-cols-1 gap-2">
                          {chars.map(char => (
                            <button
                              key={char.id}
                              onClick={() => handleCharSelect(char.id)}
                              className={`p-4 rounded-2xl border text-left transition-all duration-300 group ${
                                selectedCharId === char.id 
                                  ? `border-sky-500 bg-sky-500/10 ring-1 ring-sky-500`
                                  : 'border-white/5 hover:border-white/20 bg-slate-900/40'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span className={`font-bold text-sm ${selectedCharId === char.id ? 'text-white' : 'text-slate-300'}`}>
                                  {char.name}
                                </span>
                                {selectedCharId === char.id && <i className="fas fa-check-circle text-sky-400"></i>}
                              </div>
                              <div className="text-[10px] opacity-40 mt-1 truncate font-medium">{char.power}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Setting Selection */}
              <div>
                <label className="block text-[10px] font-black text-sky-300 uppercase tracking-widest mb-3">Latar Novel</label>
                <select
                  value={selectedScene}
                  onChange={(e) => setSelectedScene(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none cursor-pointer font-bold text-slate-300"
                >
                  {SCENES.map(scene => (
                    <option key={scene.id} value={scene.id}>{scene.name}</option>
                  ))}
                </select>
              </div>

              {/* Custom Description with Presets */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="block text-[10px] font-black text-sky-300 uppercase tracking-widest">Detail Skenario Novel</label>
                  <span className={`text-[10px] font-black ${customDescription.length > 180 ? "text-red-400" : "text-slate-600"}`}>
                    {customDescription.length}/200
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {lorePresets.map(preset => (
                    <button
                      key={preset.label}
                      onClick={() => setCustomDescription(preset.text)}
                      className="text-[9px] font-black px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded-full hover:bg-sky-500 hover:text-white transition-all uppercase tracking-tighter"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <textarea
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value.slice(0, 200))}
                  placeholder="Ceritakan kejadian di novel ini... (Misal: Zaky sedang terbang menembus awan)"
                  className="w-full bg-slate-900/80 border border-white/10 rounded-2xl p-4 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none h-24 placeholder:text-slate-700 leading-relaxed"
                />
              </div>

              {/* Dimensions */}
              <div>
                <label className="block text-[10px] font-black text-sky-300 uppercase tracking-widest mb-3">Format Wallpaper</label>
                <div className="grid grid-cols-3 gap-3">
                  {[AspectRatio.LANDSCAPE, AspectRatio.PORTRAIT, AspectRatio.SQUARE].map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all ${
                        aspectRatio === ratio
                          ? 'border-sky-500 bg-sky-500/20 text-white shadow-lg shadow-sky-500/10'
                          : 'border-white/5 bg-slate-900/40 hover:bg-slate-800'
                      }`}
                    >
                      {ratio === AspectRatio.LANDSCAPE ? 'Desktop' : ratio === AspectRatio.PORTRAIT ? 'Mobile' : 'Square'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`w-full py-5 rounded-2xl font-orbitron font-bold text-sm tracking-widest shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${
                  isGenerating 
                    ? 'bg-slate-800 cursor-wait' 
                    : 'bg-gradient-to-br from-sky-400 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-white shadow-sky-500/20'
                }`}
              >
                {isGenerating ? (
                  <>
                    <i className="fas fa-atom fa-spin"></i> CREATING ART...
                  </>
                ) : (
                  <>
                    <i className="fas fa-wand-sparkles"></i> GENERATE WALLPAPER
                  </>
                )}
              </button>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-4 rounded-2xl animate-pulse flex gap-3 items-center">
                  <i className="fas fa-triangle-exclamation"></i>
                  {error}
                </div>
              )}
            </div>
          </section>
        </aside>

        {/* Display Canvas */}
        <div className="lg:col-span-8 mt-8 lg:mt-0 space-y-8">
          <section className="glass-panel p-4 md:p-8 rounded-[40px] min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden shadow-inner border-white/5 bg-slate-900/40">
            {/* Loading Overlay */}
            {isGenerating && (
              <div className="absolute inset-0 z-20 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8">
                <div className="relative mb-12">
                  <div className="w-32 h-32 border-4 border-sky-500/10 rounded-full"></div>
                  <div className="absolute inset-0 w-32 h-32 border-4 border-t-sky-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fas fa-dragon text-5xl text-sky-400 animate-pulse"></i>
                  </div>
                </div>
                <h3 className="font-orbitron text-2xl font-bold tracking-tighter text-white mb-3 uppercase">Menyusun Esensi Novel...</h3>
                <p className="text-sky-300/40 max-w-sm text-sm font-medium tracking-wide">
                  Gemini sedang menggambar "${selectedTeamId ? TEAMS.find(t => t.id === selectedTeamId)?.name : CHARACTERS.find(c => c.id === selectedCharId)?.name}" 
                  di ${SCENES.find(s => s.id === selectedScene)?.name}...
                </p>
              </div>
            )}

            {!currentImage && !isGenerating && (
              <div className="text-center py-32 space-y-8">
                <div className="relative inline-block">
                  <div className="absolute -inset-20 bg-sky-500/10 blur-[120px] rounded-full"></div>
                  <i className="fas fa-book-sparkles text-8xl text-slate-800 relative animate-float"></i>
                </div>
                <div>
                  <h3 className="text-3xl font-orbitron font-bold text-slate-500 tracking-tighter uppercase">Visualisasi Novel</h3>
                  <p className="text-slate-600 mt-4 max-w-sm mx-auto text-sm font-bold uppercase tracking-widest leading-relaxed">
                    Setiap pahlawan adalah pria berambut hitam dengan kekuatan elemen unik. Ciptakan wallpaper impianmu sekarang.
                  </p>
                </div>
              </div>
            )}

            {currentImage && (
              <div className="w-full space-y-10 animate-in fade-in zoom-in-95 duration-700">
                <div className={`relative group w-full ${aspectRatio === AspectRatio.PORTRAIT ? 'max-w-sm' : 'max-w-full'} mx-auto shadow-[0_0_150px_rgba(0,0,0,0.9)] rounded-[32px] overflow-hidden border border-white/10 bg-black`}>
                  <img 
                    src={currentImage.url} 
                    alt="Generated Wallpaper"
                    className="w-full h-auto object-contain transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-10">
                    <div className="w-full flex justify-between items-center">
                       <div>
                          <p className="text-sky-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Lore Certified</p>
                          <h4 className="text-white font-orbitron font-bold text-xl uppercase tracking-tighter">{currentImage.prompt}</h4>
                       </div>
                       <button 
                        onClick={() => downloadImage(currentImage.url, `bulan-langit-${currentImage.id}.png`)}
                        className="bg-sky-500 text-white p-5 rounded-2xl shadow-2xl hover:bg-white hover:text-sky-600 transition-all transform hover:-translate-y-2"
                      >
                        <i className="fas fa-download text-2xl"></i>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-sky-500/10 text-sky-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-sky-500/20">Phase 3 Visual</span>
                      <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">{new Date(currentImage.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <h3 className="font-orbitron font-black text-2xl tracking-tighter text-white uppercase">{currentImage.prompt}</h3>
                    <p className="text-xs text-slate-500 font-bold tracking-widest uppercase italic">"Dunia Ahonok akan bangkit melalui kekuatan Langit dan Bulan."</p>
                  </div>
                  <button 
                    onClick={() => downloadImage(currentImage.url, `wallpaper.png`)}
                    className="w-full md:w-auto px-10 py-5 bg-white text-slate-950 font-orbitron font-black rounded-2xl transition-all hover:bg-sky-500 hover:text-white shadow-2xl active:scale-95"
                  >
                    SAVE TO DEVICE
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* History / Gallery */}
          {history.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-orbitron font-bold tracking-[0.4em] text-slate-500 flex items-center gap-3 uppercase">
                  <i className="fas fa-images text-sky-500"></i> Arsip Visual
                </h3>
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{history.length} FILES</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {history.map((img) => (
                  <div 
                    key={img.id} 
                    className={`glass-panel p-1.5 rounded-2xl cursor-pointer hover:ring-4 hover:ring-sky-500/50 transition-all duration-500 group relative overflow-hidden aspect-square shadow-xl ${currentImage?.id === img.id ? 'ring-2 ring-sky-500' : 'opacity-40 hover:opacity-100'}`}
                    onClick={() => setCurrentImage(img)}
                  >
                    <img src={img.url} alt="History Entry" className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-sky-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                      <i className="fas fa-expand text-white text-xl"></i>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-32 border-t border-white/5 pt-20 pb-12 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 px-32 flex justify-center">
          <div className="w-64 h-full bg-gradient-to-r from-transparent via-sky-500/20 to-transparent"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center gap-12 mb-12 text-slate-800">
             <i className="fab fa-artstation text-2xl hover:text-sky-400 transition-colors cursor-pointer"></i>
             <i className="fab fa-deviantart text-2xl hover:text-sky-400 transition-colors cursor-pointer"></i>
             <i className="fab fa-twitter text-2xl hover:text-sky-400 transition-colors cursor-pointer"></i>
          </div>
          <div className="font-orbitron font-black tracking-[0.6em] text-slate-800 text-sm mb-6 uppercase">
            Semesta Bulan Dan Langit
          </div>
          <p className="text-[10px] text-slate-600 max-w-lg mx-auto leading-loose font-bold uppercase tracking-[0.1em]">
            Visualisasi resmi untuk novel "Bulan Dan Langit". <br/>
            Sistem ini menggunakan kecerdasan buatan untuk merubah teks novel menjadi karya seni visual.
          </p>
          <div className="mt-12 text-[9px] text-slate-800 font-black tracking-widest uppercase">
            &copy; 2024 • ARVIO MAGANI RALLYTAMA & MUHAMMAD GHAZI DARIS HAMIZAN
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
