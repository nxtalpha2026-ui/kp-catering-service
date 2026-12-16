'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Film, CheckCircle2 } from 'lucide-react';
import { VideoItem } from '@/types';

interface VideoGallerySectionProps {
  videos: VideoItem[];
  onOpenBookingModal: (service?: string) => void;
}

export const VideoGallerySection: React.FC<VideoGallerySectionProps> = ({ videos, onOpenBookingModal }) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const videoRef = useRef<HTMLVideoElement>(null);

  const categories = ['All', ...Array.from(new Set(videos.map((v) => v.category)))];

  const filteredVideos = selectedFilter === 'All'
    ? videos
    : videos.filter((v) => v.category === selectedFilter);

  const activeVideo = filteredVideos[activeVideoIndex] || videos[0];

  const handlePlayToggle = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullScreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url;
  };

  return (
    <section id="videos" className="relative py-24 sm:py-28 bg-white border-t border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 space-y-4">
          <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans uppercase tracking-wide font-bold">
            <Film className="w-4 h-4" />
            <span>Catering Event Videos</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
                Live Kitchen &amp; <br />
                <span className="text-emerald-700">
                  Catering Event Videos
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
                Watch our chefs and serving staff in action at real weddings, banana leaf meals, and reception halls across Puducherry.
              </p>
            </div>
          </div>
        </div>

        {/* Video Category Filter Buttons */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-emerald-900/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedFilter(cat);
                setActiveVideoIndex(0);
                setIsPlaying(false);
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-sans transition-all font-semibold ${
                selectedFilter === cat
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 border border-emerald-900/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video Player */}
        {activeVideo && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black border border-emerald-500/30 shadow-2xl group">
                {activeVideo.isYoutube || activeVideo.videoUrl.includes('youtube') ? (
                  <iframe
                    src={getEmbedUrl(activeVideo.videoUrl)}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      src={activeVideo.videoUrl}
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="w-full h-full object-cover"
                    />

                    {!isPlaying && (
                      <div
                        onClick={handlePlayToggle}
                        className="absolute inset-0 bg-black/35 flex items-center justify-center cursor-pointer transition-colors hover:bg-black/25"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-700 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={handlePlayToggle}
                          className="p-2 text-white hover:text-blue-300"
                          aria-label={isPlaying ? 'Pause' : 'Play'}
                        >
                          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                        </button>
                        <button
                          onClick={handleMuteToggle}
                          className="p-2 text-white hover:text-blue-300"
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                        >
                          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                        </button>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-sans text-blue-300 font-bold">
                          {activeVideo.category}
                        </span>
                        <button
                          onClick={handleFullScreen}
                          className="p-2 text-white hover:text-blue-300"
                          aria-label="Full Screen"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Active Video Info Card */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-emerald-900/10 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans text-emerald-700 font-bold">
                    {activeVideo.category}
                  </span>
                  <span className="text-xs text-slate-600 font-sans font-medium">
                    KR Catering Event Video
                  </span>
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-900">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-slate-700 font-normal leading-relaxed">
                  {activeVideo.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/10">
                  <span className="text-xs sm:text-sm text-emerald-700 flex items-center space-x-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Filmed on location in Puducherry</span>
                  </span>
                  <button
                    onClick={() => onOpenBookingModal(activeVideo.title)}
                    className="text-xs sm:text-sm font-sans text-emerald-800 hover:text-emerald-950 underline underline-offset-4 font-bold"
                  >
                    Book Similar Catering →
                  </button>
                </div>
              </div>
            </div>

            {/* Playlist Column */}
            <div className="lg:col-span-4 space-y-3">
              <span className="block text-xs uppercase font-sans tracking-wide text-emerald-800 pb-2 border-b border-emerald-900/10 font-bold">
                Event Video Playlist ({filteredVideos.length})
              </span>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {filteredVideos.map((vid, idx) => {
                  const isCurrent = idx === activeVideoIndex;
                  return (
                    <div
                      key={vid.id}
                      onClick={() => {
                        setActiveVideoIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`p-4 rounded-xl cursor-pointer transition-all border ${
                        isCurrent
                          ? 'bg-emerald-50 border-emerald-600 shadow-md'
                          : 'bg-white border-emerald-900/15 hover:border-emerald-500 hover:bg-emerald-50/40 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-sans text-emerald-700 font-bold">
                              {vid.category}
                            </span>
                            <span className="text-xs text-slate-500 font-medium">#{idx + 1}</span>
                          </div>
                          <h4 className="font-sans text-sm font-bold text-slate-900 line-clamp-1">
                            {vid.title}
                          </h4>
                          <p className="text-xs text-slate-700 line-clamp-2 font-normal">
                            {vid.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
