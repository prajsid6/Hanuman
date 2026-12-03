import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { CapturedLocation } from '../lib/geolocation';

interface CapturedLocationEditorProps {
  value: CapturedLocation | null;
}

export const CapturedLocationEditor: React.FC<CapturedLocationEditorProps> = ({
  value
}) => {
  const mapsUrl = value
    ? `https://www.google.com/maps?q=${value.latitude},${value.longitude}`
    : null;

  return (
    <section className="mt-3 rounded-xl border border-spider-border bg-spider-bg/70 p-3" aria-label="Captured location">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold text-spider-text">
          <MapPin className="h-3.5 w-3.5 text-spider-deep" />
          Location preview coming soon
        </p>
        {mapsUrl && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[10px] font-bold text-spider-deep hover:underline"
          >
            View in Google Maps <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-spider-muted">
        Choose a safe nearby meeting point; do not share your home address.
      </p>
    </section>
  );
};
