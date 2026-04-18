/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, BookOpen, Users, Compass, ChevronRight, Heart, Share2, MessageSquare } from 'lucide-react';
import { generateContentMatch } from './services/gemini';

export default function App() {
  const [activeTab, setActiveTab] = useState<'generate' | 'community' | 'explore'>('generate');
  const [loading, setLoading] = useState(false);
  const [outline, setOutline] = useState<string | null>(null);
  const [interests] = useState(['Identity', 'Heritage', 'Acceptance', 'Modern Love', 'Family Traditions']);

  const handleGenerate = async () => {
    setLoading(true);
    // Custom prompt for the specific request
    const prompt = `Create a complex, moving story outline that explores themes of identity and belonging for gay Asian characters. 
    Focus on the intersection of their cultural heritage and sexual orientation, and their journey to find acceptance and community.
    Include acts, character beats, and a central emotional conflict. Use Markdown formatting.`;
    
    try {
      // Re-using the service but with a specific override logic if I want, 
      // or just calling it directly since I already have GenAI in services/gemini.tsx
      // Let's actually refine the gemini service to take a full prompt or just use it here.
      const result = await generateContentMatch([prompt]); // Passing prompt as interest for now, will fix service
      setOutline(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-serif selection:bg-[#E2D1C3]">
      {/* Navigation */}
      <nav className="border-b border-[#E2D1C3]/30 px-6 py-4 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C9B1A1] to-[#E2D1C3] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-medium tracking-tight">Prism Architect</span>
        </div>
        <div className="flex gap-8 text-sm font-sans uppercase tracking-widest font-medium">
          {['generate', 'community', 'explore'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`transition-colors ${activeTab === tab ? 'text-[#C9B1A1]' : 'text-[#8E8E8E] hover:text-[#1A1A1A]'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="bg-[#1A1A1A] text-white px-5 py-2 rounded-full text-sm font-sans uppercase tracking-widest hover:bg-[#C9B1A1] transition-all">
          Profile
        </button>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'generate' && (
            <motion.div
              key="generate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <header className="text-center space-y-4">
                <motion.h1 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-5xl md:text-7xl font-light leading-tight italic"
                >
                  Weaving Heritage <br />& Identity.
                </motion.h1>
                <p className="font-sans text-[#8E8E8E] max-w-lg mx-auto leading-relaxed">
                  Generate narrative outlines exploring the intersection of cultural legacy and queer belonging.
                </p>
              </header>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E2D1C3]/20 flex flex-col md:flex-row gap-8 items-center justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-medium">The Narrative Lens</h3>
                  <div className="flex flex-wrap gap-2">
                    {interests.map(i => (
                      <span key={i} className="text-xs font-sans uppercase tracking-widest px-3 py-1 bg-[#FDFCFB] border border-[#E2D1C3]/30 rounded-full text-[#8E8E8E]">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={handleGenerate}
                  disabled={loading}
                  className="flex items-center gap-3 bg-[#C9B1A1] text-white px-8 py-4 rounded-full font-sans uppercase tracking-widest hover:shadow-lg hover:bg-[#B89F8F] transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <BookOpen className="w-5 h-5" />
                      Generate Outline
                    </>
                  )}
                </button>
              </div>

              {outline && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-10 shadow-xl border border-[#E2D1C3]/10 relative overflow-hidden"
                >
                   <div className="absolute top-0 right-0 p-4 flex gap-2">
                      <button className="p-2 rounded-full border border-[#E2D1C3]/30 hover:bg-[#FDFCFB]"><Heart className="w-4 h-4" /></button>
                      <button className="p-2 rounded-full border border-[#E2D1C3]/30 hover:bg-[#FDFCFB]"><Share2 className="w-4 h-4" /></button>
                   </div>
                   <div className="prose prose-stone max-w-none prose-headings:font-serif prose-p:font-serif prose-p:text-lg prose-p:leading-relaxed text-[#4A4A4A]">
                      {outline.split('\n').map((line, i) => (
                        <p key={i} className={line.startsWith('#') ? 'text-2xl font-medium text-[#1A1A1A] mt-6 mb-4 italic' : 'mb-3'}>
                          {line}
                        </p>
                      ))}
                   </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'community' && (
            <motion.div
              key="community"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-[#E2D1C3]/20 space-y-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E2D1C3]" />
                    <div>
                      <h4 className="font-medium">Citizen of Prism</h4>
                      <p className="text-xs font-sans text-[#8E8E8E] uppercase tracking-wider">Posted 2h ago</p>
                    </div>
                  </div>
                  <p className="text-[#4A4A4A] leading-relaxed italic">"A story about a lineage of tea masters and the silent understanding between father and son..."</p>
                  <div className="flex gap-4 text-xs font-sans text-[#8E8E8E] uppercase tracking-widest pt-4 border-t border-[#E2D1C3]/10">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> 24</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> 8</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'explore' && (
             <motion.div
              key="explore"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Tradition', 'Pulse', 'Haven'].map((cat, i) => (
                  <div key={cat} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#E2D1C3]">
                    <img 
                      src={`https://picsum.photos/seed/${cat}/800/1200`} 
                      className="object-cover w-full h-full opacity-60 group-hover:scale-110 transition-transform duration-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
                      <span className="text-[10px] uppercase tracking-[0.3em] opacity-80 mb-1">Chapter 0{i+1}</span>
                      <h3 className="text-2xl font-light italic">{cat}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative */}
      <div className="fixed bottom-0 left-0 p-12 -z-10 opacity-10">
        <Compass className="w-64 h-64 rotate-12" />
      </div>
    </div>
  );
}
