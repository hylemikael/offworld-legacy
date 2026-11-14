'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Focus,
  Cpu,
  ArrowLeft,
  RotateCw,
  ExternalLink,
  Calendar,
  Rocket,
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Image as ImageIcon,
  Maximize2,
  ChevronRight,
  ShieldCheck,
  Layers,
  Radio,
  Zap,
  Globe,
  Sparkles,
  Info,
} from 'lucide-react';
import { ExhibitPlatformData, ExhibitImage } from '@/utils/types';
import { soundSystem } from '@/utils/audio';

interface ExhibitModalProps {
  platform: ExhibitPlatformData | null;
  onClose: () => void;
  onFocus: () => void;
  isInspectMode?: boolean;
  onToggleInspectMode?: () => void;
}

type TabType = 'story' | 'gallery' | 'timeline' | 'specs' | 'sources';

export function ExhibitModal({
  platform,
  onClose,
  onFocus,
  isInspectMode = false,
  onToggleInspectMode,
}: ExhibitModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('story');
  const [selectedImage, setSelectedImage] = useState<ExhibitImage | null>(null);

  const handleSelectTab = (tab: TabType) => {
    if (tab !== activeTab) {
      soundSystem.playTabSwitch();
      setActiveTab(tab);
    }
  };

  const handleSelectImage = (image: ExhibitImage) => {
    soundSystem.playImageOpen();
    setSelectedImage(image);
  };

  const handleCloseLightbox = () => {
    soundSystem.playCloseExhibit();
    setSelectedImage(null);
  };

  // Reset tab and lightbox when platform changes
  useEffect(() => {
    setActiveTab('story');
    setSelectedImage(null);
  }, [platform?.id]);

  // Keyboard shortcut listener: ESC closes modal or lightbox
  useEffect(() => {
    if (!platform) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedImage) {
          soundSystem.playCloseExhibit();
          setSelectedImage(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [platform, selectedImage, onClose]);

  if (!platform) return null;

  const galleryImages: ExhibitImage[] = platform.gallery && platform.gallery.length > 0
    ? platform.gallery
    : platform.imagePath
    ? [
        {
          url: platform.imagePath,
          title: platform.name,
          caption: platform.imageCaption || 'Official NASA Mission Visualization',
          credit: 'NASA Science / Mission Archive',
        },
      ]
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl text-slate-100 overflow-hidden animate-in fade-in duration-300 pointer-events-auto select-text"
      role="dialog"
      aria-modal="true"
      aria-label={`${platform.name} Exhibition`}
    >
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* =========================================================================
          1. CINEMATIC MUSEUM TOP HEADER
          ========================================================================= */}
      <header className="relative z-10 shrink-0 border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-start md:items-center space-x-4">
          {/* Mission Emblem / Icon */}
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-slate-900 border border-sky-400/40 flex items-center justify-center text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.2)] shrink-0">
            <Rocket size={24} />
          </div>

          <div>
            <div className="flex items-center space-x-2 text-[11px] font-mono tracking-widest uppercase text-sky-400">
              <span className="font-semibold text-slate-300">OFFWORLD ARCHIVES</span>
              <span className="text-slate-600">//</span>
              <span>{platform.wing}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">{platform.category}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center space-x-3 mt-0.5">
              <span>{platform.name}</span>
            </h1>

            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="inline-flex items-center space-x-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-950/60 border border-amber-600/50 text-amber-300 font-medium shadow-sm">
                <AlertTriangle size={12} />
                <span>{platform.status}</span>
              </span>
              <span className="text-xs font-mono text-slate-400">
                Launch: <span className="text-slate-200">{platform.launchDate}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* 360 Inspect Button */}
          {onToggleInspectMode && (
            <button
              onClick={onToggleInspectMode}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border text-xs font-mono tracking-wider transition-all shadow-sm ${
                isInspectMode
                  ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                  : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="Inspect 3D Spacecraft with 360° Rotation"
            >
              <RotateCw size={14} className={isInspectMode ? 'animate-spin' : ''} />
              <span>{isInspectMode ? '360° Active' : 'Inspect in 3D'}</span>
            </button>
          )}

          {/* Focus Camera Button */}
          <button
            onClick={onFocus}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono tracking-wider transition-all"
            title="Focus camera viewpoint directly onto spacecraft"
          >
            <Focus size={14} />
            <span>Focus Plinth</span>
          </button>

          {/* Return / Back to Museum Button */}
          <button
            onClick={() => {
              soundSystem.playCloseExhibit();
              onClose();
            }}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs font-mono tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(56,189,248,0.3)]"
            title="Close Exhibition and Return to Exploration [ESC]"
          >
            <ArrowLeft size={15} />
            <span>Back to Museum [ESC]</span>
          </button>
        </div>
      </header>

      {/* =========================================================================
          2. EXHIBITION NAVIGATION TABS
          ========================================================================= */}
      <nav className="relative z-10 shrink-0 flex border-b border-slate-800 bg-slate-950/80 px-6 overflow-x-auto text-xs font-mono">
        <button
          onClick={() => handleSelectTab('story')}
          className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium tracking-wide transition-colors whitespace-nowrap ${
            activeTab === 'story'
              ? 'border-sky-400 text-sky-300 bg-sky-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
          }`}
        >
          <BookOpen size={14} />
          <span>Mission Story & Science</span>
        </button>

        <button
          onClick={() => handleSelectTab('gallery')}
          className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium tracking-wide transition-colors whitespace-nowrap ${
            activeTab === 'gallery'
              ? 'border-sky-400 text-sky-300 bg-sky-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
          }`}
        >
          <ImageIcon size={14} />
          <span>NASA Photo Gallery ({galleryImages.length})</span>
        </button>

        <button
          onClick={() => handleSelectTab('timeline')}
          className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium tracking-wide transition-colors whitespace-nowrap ${
            activeTab === 'timeline'
              ? 'border-sky-400 text-sky-300 bg-sky-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
          }`}
        >
          <Clock size={14} />
          <span>Chronological Timeline</span>
        </button>

        <button
          onClick={() => handleSelectTab('specs')}
          className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium tracking-wide transition-colors whitespace-nowrap ${
            activeTab === 'specs'
              ? 'border-sky-400 text-sky-300 bg-sky-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
          }`}
        >
          <Cpu size={14} />
          <span>Technical Specifications</span>
        </button>

        <button
          onClick={() => handleSelectTab('sources')}
          className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium tracking-wide transition-colors whitespace-nowrap ${
            activeTab === 'sources'
              ? 'border-sky-400 text-sky-300 bg-sky-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
          }`}
        >
          <ShieldCheck size={14} />
          <span>Verified NASA Sources</span>
        </button>
      </nav>

      {/* =========================================================================
          3. MAIN SCROLLABLE EXHIBIT CONTENT
          ========================================================================= */}
      <main className="relative z-10 flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* -------------------------------------------------------------------
              TAB 1: MISSION STORY & SCIENCE (All 8 Detailed Chapters)
              ------------------------------------------------------------------- */}
          {activeTab === 'story' && (
            <div className="space-y-10 animate-in fade-in duration-300">
              {/* Hero Banner Section */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/80 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[360px]">
                  {/* Visual Image Presentation */}
                  <div className="lg:col-span-7 relative overflow-hidden bg-slate-950 flex items-center justify-center group">
                    <img
                      src={platform.imagePath || galleryImages[0]?.url}
                      alt={platform.name}
                      className="w-full h-full object-cover object-center max-h-[460px] group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950" />
                    
                    {/* Image Caption Tag */}
                    <div className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-slate-300 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800">
                      {platform.imageCaption || galleryImages[0]?.caption}
                    </div>
                  </div>

                  {/* Summary & Key Metrics */}
                  <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between bg-slate-950/90">
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-mono text-sky-400 uppercase tracking-widest">
                        <Sparkles size={14} />
                        <span>Curated Mission Overview</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mt-1">
                        {platform.name}
                      </h2>
                      <p className="text-sm text-slate-300 leading-relaxed mt-3">
                        {platform.missionObjective}
                      </p>
                    </div>

                    {/* Quick Metric Badges */}
                    <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-800/80 text-xs font-mono">
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block uppercase">Launch Date</span>
                        <span className="text-sky-300 font-semibold mt-0.5 block">{platform.launchDate}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block uppercase">Launch Vehicle</span>
                        <span className="text-slate-200 font-semibold mt-0.5 block truncate" title={platform.launchVehicle}>{platform.launchVehicle}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block uppercase">3D Provenance</span>
                        <span className="text-emerald-300 font-semibold mt-0.5 block truncate" title={platform.modelAttribution}>{platform.modelType === 'nasa_official' ? 'NASA 3D Asset' : 'Procedural Model'}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block uppercase">Current State</span>
                        <span className="text-amber-300 font-semibold mt-0.5 block truncate" title={platform.abandonedStatus}>Preserved / Abandoned</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrative Exhibition Chapters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Chapter 1: Why NASA Created the Spacecraft */}
                <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
                    <Rocket size={15} />
                    <span>1. Origin & Purpose: Why NASA Built It</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-light">
                    {platform.creationReason || platform.missionObjective}
                  </p>
                </section>

                {/* Chapter 2: How Its Technology Worked */}
                <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                    <Zap size={15} />
                    <span>2. Engineering: How the Technology Worked</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-light">
                    {platform.technologyOverview || platform.spacecraftDetails}
                  </p>
                </section>
              </div>

              {/* Chapter 3: The Complete Mission Story */}
              <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
                <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
                  <Globe size={16} />
                  <span>3. The Full Mission Journey</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Chronicles of Deep Space Flight
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed font-light">
                  {platform.missionStory || platform.missionObjective}
                </p>
              </section>

              {/* Chapter 4: Important Discoveries and Scientific Achievements */}
              <section className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
                  <Award size={16} />
                  <span>4. Scientific Discoveries & Breakthroughs</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {platform.scientificContributions.map((discovery, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start space-x-3 hover:border-sky-500/40 transition-colors"
                    >
                      <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {discovery}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 5 & 6: Challenges & Final Fate */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Chapter 5: Historic Challenges and Crises */}
                <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                    <Info size={15} />
                    <span>5. Historical Challenges & Deep Space Crises</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-light">
                    {platform.historicalChallenges || platform.abandonmentReason}
                  </p>
                </section>

                {/* Chapter 6: Final Mission & What Happened Afterward */}
                <section className="p-6 rounded-2xl bg-amber-950/20 border border-amber-800/50 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold">
                    <Clock size={15} />
                    <span>6. Final Mission & What Happened Afterward</span>
                  </div>
                  <p className="text-sm text-amber-100/90 leading-relaxed font-light">
                    {platform.finalFateStory || platform.abandonmentReason}
                  </p>
                  <div className="pt-2 text-xs font-mono text-amber-300/80 border-t border-amber-900/40">
                    <strong className="text-amber-200">Current Status:</strong> {platform.abandonedStatus}
                  </div>
                </section>
              </div>

              {/* Chapter 7: Contribution to Modern Space Exploration */}
              <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-900/40 space-y-3 shadow-lg">
                <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
                  <Layers size={16} />
                  <span>7. Legacy & Contribution to Modern Exploration</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Pioneering the Next Generation of Spacecraft
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed font-light">
                  {platform.modernContribution || platform.historicalSignificance}
                </p>
              </section>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 2: AUTHENTIC NASA PHOTO GALLERY
              ------------------------------------------------------------------- */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <ImageIcon size={18} className="text-sky-400" />
                    <span>Authentic NASA Photographic Archive</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Verified photographs, diagrams, and imaging returned by {platform.name}.
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Click any image to view in high resolution
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages.map((image, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectImage(image)}
                    className="group rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 hover:border-sky-500/60 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl flex flex-col"
                  >
                    <div className="relative aspect-video overflow-hidden bg-slate-950">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors" />
                      <div className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-950/80 text-slate-300 group-hover:text-sky-400 transition-colors">
                        <Maximize2 size={14} />
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <h4 className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                          {image.title}
                        </h4>
                        <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mt-1 font-light">
                          {image.caption}
                        </p>
                      </div>

                      <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-800/80">
                        {image.credit}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 3: CHRONOLOGICAL MISSION TIMELINE
              ------------------------------------------------------------------- */}
          {activeTab === 'timeline' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Clock size={18} className="text-sky-400" />
                  <span>Chronological Mission Flight Log</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Key milestones, encounters, and critical operations from launch to mission conclusion.
                </p>
              </div>

              <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-sky-400 before:via-slate-700 before:to-slate-800">
                {platform.timeline.map((event, idx) => (
                  <div key={idx} className="relative group">
                    {/* Glowing Node Dot */}
                    <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-slate-950 border-2 border-sky-400 group-hover:bg-sky-400 group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(56,189,248,0.5)]" />

                    <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 group-hover:border-slate-700 transition-colors space-y-1.5 shadow-md">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-950/80 border border-sky-800 text-sky-300 font-mono text-xs font-bold">
                          {event.year}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {event.date}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white">
                        {event.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 4: TECHNICAL SPECIFICATIONS
              ------------------------------------------------------------------- */}
          {activeTab === 'specs' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Cpu size={18} className="text-sky-400" />
                  <span>Engineering & Flight Specifications</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Verified parameters recorded in official NASA NSSDCA and JPL flight documentation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Launch & Core Parameters */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 uppercase">Launch Date</span>
                  <span className="text-white font-semibold text-right">{platform.launchDate}</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 uppercase">Launch Vehicle</span>
                  <span className="text-white font-semibold text-right">{platform.launchVehicle}</span>
                </div>

                {platform.specs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs font-mono"
                  >
                    <span className="text-slate-400 uppercase">{item.label}</span>
                    <span className="text-white font-semibold text-right">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Provenance Badge */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-2 mt-6">
                <span className="text-slate-400">3D Asset Model Provenance:</span>
                <span className="text-sky-300 font-medium">{platform.modelAttribution}</span>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------------
              TAB 5: VERIFIED NASA SOURCES
              ------------------------------------------------------------------- */}
          {activeTab === 'sources' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <ShieldCheck size={18} className="text-sky-400" />
                  <span>Official NASA Archives & Verified References</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  All dates, mission outcomes, discoveries, and specifications adhere strictly to official NASA documentation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {platform.nasaReferences.map((ref, idx) => (
                  <a
                    key={idx}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/60 hover:bg-slate-900 transition-all duration-300 group flex flex-col justify-between space-y-4 shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-semibold">
                          {ref.organization}
                        </span>
                        <ExternalLink size={14} className="text-slate-400 group-hover:text-sky-400 transition-colors" />
                      </div>

                      <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors mt-2">
                        {ref.title}
                      </h4>
                    </div>

                    <div className="text-[11px] font-mono text-slate-400 truncate pt-2 border-t border-slate-800/80">
                      {ref.url}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* =========================================================================
          4. LIGHTBOX MODAL FOR FULL-RESOLUTION PHOTOGRAPHS
          ========================================================================= */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={handleCloseLightbox}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="px-5 py-3 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">{selectedImage.title}</h4>
                <p className="text-[10px] font-mono text-sky-400">{selectedImage.credit}</p>
              </div>
              <button
                onClick={handleCloseLightbox}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Close Image [ESC]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Lightbox Image View */}
            <div className="flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[300px]">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            {/* Lightbox Caption */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/90 text-xs text-slate-200 leading-relaxed font-light">
              {selectedImage.caption}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          5. BOTTOM FOOTER STATUS BAR
          ========================================================================= */}
      <footer className="relative z-10 shrink-0 border-t border-slate-800/80 bg-slate-950/90 px-6 py-3 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-2">
        <div className="flex items-center space-x-2 text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>NATIONAL SPACE CURATORIAL ARCHIVE</span>
          <span className="text-slate-600">•</span>
          <span>OFFICIAL NASA 3D REPOSITORY</span>
        </div>

        <button
          onClick={() => {
            soundSystem.playCloseExhibit();
            onClose();
          }}
          className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Exit Exhibition [ESC]</span>
        </button>
      </footer>
    </div>
  );
}
