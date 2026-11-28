import { MapPin } from 'lucide-react';

export const PARK_ADDRESS = '134 Hall Street, Suite H, Concord, NH 03301';

export const PARK_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PARK_ADDRESS)}`;

const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(PARK_ADDRESS)}&ll=43.1797206,-71.5258487&z=17&output=embed`;

interface MapProps {
  className?: string;
}

export function Map({ className = '' }: MapProps) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-lg border border-amber-600/20 bg-gray-800 shadow-2xl">
        <iframe
          title="Map showing The Hoppy Dog at 134 Hall Street, Suite H, Concord, New Hampshire"
          src={MAP_EMBED_URL}
          className="h-96 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-lg leading-relaxed text-gray-300">
          134 Hall Street, Suite H
          <br />
          Concord, NH 03301
        </p>
        <a
          href={PARK_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          <MapPin className="h-5 w-5" aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
