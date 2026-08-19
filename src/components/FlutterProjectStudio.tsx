/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smartphone, Download, Copy, Check, Terminal, Code2, 
  Database, FileCode, CheckCircle, Apple, Layers, Sparkles, Folder
} from 'lucide-react';
import JSZip from 'jszip';
import { FLUTTER_PROJECT_FILES, FlutterFile } from '../data/flutterProjectSource';

export const FlutterProjectStudio: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<FlutterFile>(FLUTTER_PROJECT_FILES[0]);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleCopy = (content: string, path: string) => {
    navigator.clipboard.writeText(content);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  const handleDownloadFullZip = async () => {
    try {
      setIsZipping(true);
      const zip = new JSZip();

      // Add all project files into zip
      FLUTTER_PROJECT_FILES.forEach(file => {
        zip.file(file.path, file.content);
      });

      // Add Supabase schema.sql
      zip.file('supabase/schema.sql', `-- Neon Vibe Supabase Production Schema\n-- Refer to Flutter Project files for Supabase client integration.`);

      // Add README.md
      zip.file('README.md', `# 🚀 Neon Vibe - Mobile Music Streaming App
Complete Android & iOS Flutter project with Material 3 Dark Mode, Supabase, and Background Audio.

## 📱 How to Build:
1. Ensure Flutter 3.x+ is installed: \`flutter doctor\`
2. Install dependencies: \`flutter pub get\`
3. Run on device / emulator: \`flutter run\`
4. Build Android APK: \`flutter build apk --release\`
5. Build iOS Release: \`flutter build ipa --no-codesign\`
`);

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'neon_vibe_flutter_mobile_project.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setIsZipping(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to generate zip:', err);
      setIsZipping(false);
    }
  };

  return (
    <div className="space-y-8 pr-2 pb-16">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-neutral-900">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 px-2.5 py-0.5 bg-cyan-400/10 border border-cyan-400/30 rounded-full font-bold flex items-center gap-1.5">
              <Smartphone className="w-3 h-3" /> Flutter Mobile Project Studio
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-purple-400 px-2.5 py-0.5 bg-purple-400/10 border border-purple-400/30 rounded-full font-bold flex items-center gap-1">
              <Apple className="w-3 h-3" /> Android APK &amp; iOS
            </span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
            Native Mobile Project Generator
          </h2>
          <p className="text-xs text-gray-400 max-w-xl">
            Production-ready Flutter Framework source code with Material Design 3, background media playback, Supabase PostgreSQL, device audio queries, and synchronized lyrics.
          </p>
        </div>

        {/* Download Full Zip Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleDownloadFullZip}
            disabled={isZipping}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:opacity-95 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all cursor-pointer disabled:opacity-50"
          >
            {isZipping ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Bundling Project Zip...
              </>
            ) : downloadSuccess ? (
              <>
                <CheckCircle className="w-4 h-4 text-white" />
                Downloaded Project!
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download Full Flutter Project (.zip)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Build Terminal Commands Quick Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl border border-neutral-900 bg-neutral-950/60 backdrop-blur-md space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase">
            <Terminal className="w-4 h-4" /> 1. Install &amp; Run
          </div>
          <div className="bg-black/70 p-2.5 rounded-xl font-mono text-[11px] text-gray-300 border border-white/5 space-y-1">
            <p className="text-gray-500"># Install packages</p>
            <p className="text-cyan-300">flutter pub get</p>
            <p className="text-gray-500 pt-1"># Run on Emulator / Phone</p>
            <p className="text-cyan-300">flutter run</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-neutral-900 bg-neutral-950/60 backdrop-blur-md space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold uppercase">
            <Smartphone className="w-4 h-4" /> 2. Android Release APK
          </div>
          <div className="bg-black/70 p-2.5 rounded-xl font-mono text-[11px] text-gray-300 border border-white/5 space-y-1">
            <p className="text-gray-500"># Build Standalone APK</p>
            <p className="text-purple-300">flutter build apk --release</p>
            <p className="text-gray-500 pt-1"># Build Play Store Bundle</p>
            <p className="text-purple-300">flutter build appbundle</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-neutral-900 bg-neutral-950/60 backdrop-blur-md space-y-2">
          <div className="flex items-center gap-2 text-pink-400 font-mono text-xs font-bold uppercase">
            <Apple className="w-4 h-4" /> 3. iOS IPA Build
          </div>
          <div className="bg-black/70 p-2.5 rounded-xl font-mono text-[11px] text-gray-300 border border-white/5 space-y-1">
            <p className="text-gray-500"># Build iOS Archive</p>
            <p className="text-pink-300">flutter build ipa --no-codesign</p>
            <p className="text-gray-500 pt-1"># Open in Xcode</p>
            <p className="text-pink-300">open ios/Runner.xcworkspace</p>
          </div>
        </div>
      </div>

      {/* Code Browser & File Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Project File Tree */}
        <div className="lg:col-span-4 backdrop-blur-xl rounded-2xl p-4 border border-white/5 bg-neutral-950/60 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
              <Folder className="w-4 h-4 text-cyan-400" /> Project Tree ({FLUTTER_PROJECT_FILES.length} Files)
            </span>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
              Flutter 3.x
            </span>
          </div>

          <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
            {FLUTTER_PROJECT_FILES.map(file => {
              const isSelected = selectedFile.path === file.path;
              return (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl font-mono text-xs text-left transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-purple-600/20 text-cyan-300 border border-cyan-500/40 shadow-lg' 
                      : 'hover:bg-white/5 text-gray-400 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <FileCode className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-cyan-400' : 'text-gray-500'}`} />
                    <span className="truncate">{file.path}</span>
                  </div>
                  <span className="font-mono text-[8px] uppercase tracking-wider text-gray-500 px-1.5 py-0.5 rounded bg-white/5 shrink-0">
                    {file.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Code Viewer */}
        <div className="lg:col-span-8 backdrop-blur-xl rounded-2xl border border-white/5 bg-neutral-950/80 overflow-hidden flex flex-col">
          {/* Code Header Bar */}
          <div className="flex items-center justify-between p-4 border-b border-white/5 bg-neutral-900/40">
            <div className="flex items-center gap-2 truncate">
              <Code2 className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="font-mono text-xs text-white font-bold truncate">
                {selectedFile.path}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(selectedFile.content, selectedFile.path)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[10px] uppercase font-semibold transition-all cursor-pointer"
              >
                {copiedPath === selectedFile.path ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gray-400" /> Copy Code
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code Viewer Body */}
          <div className="p-4 flex-1 overflow-x-auto max-h-[500px] overflow-y-auto scrollbar-thin font-mono text-xs text-gray-300 bg-black/50 leading-relaxed select-text">
            <pre><code>{selectedFile.content}</code></pre>
          </div>
        </div>

      </div>
    </div>
  );
};
