import React from 'react';
import { X, MapPin, Clock, IndianRupee } from 'lucide-react';

export default function SpotDetailModal({ spot, onClose }) {
  if (!spot) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in-up" onClick={onClose} style={{ animationDuration: '0.3s' }} />
      <div className="relative w-full max-w-3xl bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-2xl z-10 animate-fade-in-up" style={{ animationDuration: '0.4s' }}>
        <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors border border-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          <X size={20} />
        </button>

        <div className="w-full h-64 md:h-80 bg-brand-surface relative">
          {spot.photos && spot.photos.length > 0 ? (
             <img src={spot.photos[0]} alt={spot.name} className="w-full h-full object-cover" />
          ) : (
             <div className="w-full h-full bg-gradient-to-br from-brand-surface to-brand-elevated flex items-center justify-center">
               <MapPin size={48} className="text-brand-sub/30" />
             </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span className="px-3 py-1 bg-brand-blue/20 text-brand-blue text-xs font-semibold rounded-full border border-brand-blue/30 backdrop-blur-md mb-2 inline-block">
              {spot.category || 'Attraction'}
            </span>
            <h2 className="text-3xl font-bold text-white drop-shadow-md">{spot.name}</h2>
          </div>
        </div>

        <div className="p-6 text-brand-ink">
          <p className="text-brand-sub mb-6 leading-relaxed">
            {spot.description || 'No description available for this spot. Enjoy the visit!'}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3 p-4 bg-brand-surface rounded-xl border border-brand-border">
              <IndianRupee className="text-brand-amber mt-1" size={20} />
              <div>
                <p className="text-xs text-brand-sub uppercase tracking-wide">Entry Fee</p>
                <p className="font-semibold text-white">{spot.entryFee || 'Free'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-brand-surface rounded-xl border border-brand-border">
              <Clock className="text-brand-emerald mt-1" size={20} />
              <div>
                <p className="text-xs text-brand-sub uppercase tracking-wide">Open Hours</p>
                <p className="font-semibold text-white">{spot.openHours || '24 Hours'}</p>
              </div>
            </div>
          </div>

          {spot.videoUrl && (
            <div className="w-full rounded-xl overflow-hidden border border-brand-border aspect-video">
              <iframe
                className="w-full h-full"
                src={spot.videoUrl.replace('watch?v=', 'embed/')}
                title="Video Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
