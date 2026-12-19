import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { tinyTick } from '../../lib/sounds';
import { cn } from '../../lib/utils';

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  preview: string;
  url: string;
}

const PLAYLIST_URL = 'https://open.spotify.com/playlist/6jiB4RHp3nz0Rd4RXGj2pl?si=a1c875beea45427e';
const FAVORITE_ARTIST_URL = 'https://open.spotify.com/artist/4YRxDV8wJFPHPTeXepOstw';
const FAVORITE_ARTIST_IMAGE =
  'https://image-cdn-ak.spotifycdn.com/image/ab67616100005174adfb0b2df04b77e43b5f7375';

const TRACKS: PlaylistTrack[] = [
  {
    id: '36N5awamOX6XX5pQn3aFXZ',
    title: 'Soni Soni',
    artist: 'Darshan Raval, Jonita Gandhi',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e022452fdaeb1028ab11be77b27',
    preview: 'https://p.scdn.co/mp3-preview/8d3c3362361d24d57f6ecf84aa4358ade62477ae',
    url: 'https://open.spotify.com/track/36N5awamOX6XX5pQn3aFXZ',
  },
  {
    id: '2E5kZ1qnB7V9bcwBEKvZv8',
    title: 'Kasturi',
    artist: 'Arijit Singh, Prasad S',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0267d0f145dcdced1054fa0ffe',
    preview: 'https://p.scdn.co/mp3-preview/79ba06219510de9e7e6e5c8aba4ba092aea66d24',
    url: 'https://open.spotify.com/track/2E5kZ1qnB7V9bcwBEKvZv8',
  },
  {
    id: '0qheD9ZwdmVKu5ktHXFbb0',
    title: 'Andaaz e Karam',
    artist: 'Madhur Sharma, Moin',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029e012a63ed996813dff3435e',
    preview: 'https://p.scdn.co/mp3-preview/0d9a92086b903777e59a979f66b9776d211ee559',
    url: 'https://open.spotify.com/track/0qheD9ZwdmVKu5ktHXFbb0',
  },
  {
    id: '02vCIHmJKXFOS9iUMXKf9W',
    title: 'Perfect Timing',
    artist: 'Ray Saetta',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0266c9070de918a32ba64699e2',
    preview: 'https://p.scdn.co/mp3-preview/8ccc8b51828d3bae03c0f8fe2fbf2bed75739150',
    url: 'https://open.spotify.com/track/02vCIHmJKXFOS9iUMXKf9W',
  },
  {
    id: '2xLaYf6XYIFz3tuUJjELAs',
    title: 'Toota Jo Kabhi Tara',
    artist: 'Sumedha Karmahe, Atif Aslam',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e028808ea1ba2cfba519e797a14',
    preview: 'https://p.scdn.co/mp3-preview/1707b1135e704c955c904001c845794c6b688464',
    url: 'https://open.spotify.com/track/2xLaYf6XYIFz3tuUJjELAs',
  },
  {
    id: '7KvmhfB69XIb4ojiUhRjir',
    title: 'Usey Kehna',
    artist: 'A.R. Rahman, Nitesh Aher, Jonita Gandhi',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027b7d130a7c838135415470f8',
    preview: 'https://p.scdn.co/mp3-preview/c1e1eb16fbb7fd9fecd294c820250782fb36c336',
    url: 'https://open.spotify.com/track/7KvmhfB69XIb4ojiUhRjir',
  },
  {
    id: '1VoorSPoJTq6K0tObRIQOv',
    title: 'Aitbaar',
    artist: 'Sachin-Jigar, Faheem Abdullah',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a4c7655c434eaaf5744e1989',
    preview: 'https://p.scdn.co/mp3-preview/9f78dabf1cfc7179c94b05e535862386839dc22f',
    url: 'https://open.spotify.com/track/1VoorSPoJTq6K0tObRIQOv',
  },
  {
    id: '06eOCDprUTBu504KAShd1D',
    title: 'Humsafar',
    artist: 'AUR',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02eb89d8805fbda75b49a39c45',
    preview: 'https://p.scdn.co/mp3-preview/112bbae49d98c9debf5a73f9b1d675247cb16845',
    url: 'https://open.spotify.com/track/06eOCDprUTBu504KAShd1D',
  },
  {
    id: '3MC7xAf4DcyWYnYfU933rj',
    title: 'Nazar Lagi',
    artist: 'Goldie Sohel, Asees Kaur',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a20fee3bde12a9eb259daa7a',
    preview: 'https://p.scdn.co/mp3-preview/b2bb1d9ece4f8667adc15185e88e99118d7904c1',
    url: 'https://open.spotify.com/track/3MC7xAf4DcyWYnYfU933rj',
  },
  {
    id: '1oHCAYOHUIrjBcizvDShgD',
    title: 'Mann Jogiya',
    artist: 'Arijit Singh, Ishita Vishwakarma',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029f7a328276d3aa6c38a15596',
    preview: 'https://p.scdn.co/mp3-preview/87196f5869d61bbba0e396c38d341ec4e4f66cf5',
    url: 'https://open.spotify.com/track/1oHCAYOHUIrjBcizvDShgD',
  },
  {
    id: '39aHB0LHPLDZNwVhMf3DNH',
    title: 'Tere Ishk Mein',
    artist: 'A.R. Rahman, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cf9866d286f21348ebdfd2ec',
    preview: 'https://p.scdn.co/mp3-preview/26c25e5128fa4d217ed753c5feff17d9686347c4',
    url: 'https://open.spotify.com/track/39aHB0LHPLDZNwVhMf3DNH',
  },
  {
    id: '0jfPsVkuCCqz8A9vDkWkMr',
    title: 'Ve Junoon',
    artist: 'Mithoon, Sayeed Quadri, Subodhh Sharma',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d8ab7965db50cf9f2ba1b89c',
    preview: 'https://p.scdn.co/mp3-preview/bc10f653c58d14f9920f8bdd3a597cbb3e9ba911',
    url: 'https://open.spotify.com/track/0jfPsVkuCCqz8A9vDkWkMr',
  },
  {
    id: '2oxJR1QaLRhLMDVZGhf2y2',
    title: 'Chann (Udta Teer)',
    artist: 'Sachin-Jigar, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02765858150b49389c64064f2c',
    preview: 'https://p.scdn.co/mp3-preview/88f3872591713ad5733ea0cd0ce5eaa66840a4ca',
    url: 'https://open.spotify.com/track/2oxJR1QaLRhLMDVZGhf2y2',
  },
  {
    id: '0H2iJVgorRR0ZFgRqGUjUM',
    title: 'Channa Mereya',
    artist: 'Pritam, Arijit Singh',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0258397d59e15b5149adf86033',
    preview: 'https://p.scdn.co/mp3-preview/9d026b4bc13afee51e8413bf3f51494a3394f1fc',
    url: 'https://open.spotify.com/track/0H2iJVgorRR0ZFgRqGUjUM',
  },
  {
    id: '0eCajpR75pDW0r64U6hP2x',
    title: 'Jo Tum Mere Ho',
    artist: 'Anuv Jain',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0272a77d038887cdc425f5ee55',
    preview: 'https://p.scdn.co/mp3-preview/3a031660b71a0f633205d140cdd63096d222213f',
    url: 'https://open.spotify.com/track/0eCajpR75pDW0r64U6hP2x',
  },
  {
    id: '1hlbywc8Jhl1FFqJxAMabE',
    title: 'Ishq',
    artist: 'Faheem Abdullah, Rauhan Malik',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020de04fd2c7c3bdc0a1d765f5',
    preview: 'https://p.scdn.co/mp3-preview/c09d0eed5f995f7784edf47e3ac9556dabef212e',
    url: 'https://open.spotify.com/track/1hlbywc8Jhl1FFqJxAMabE',
  },
  {
    id: '2XrR0OYUdNHPoenxWnLmME',
    title: 'Sanson Ki Mala',
    artist: 'Nusrat Fateh Ali Khan',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02baab79714d224a93c1917794',
    preview: 'https://p.scdn.co/mp3-preview/7eab0576fa75189129de2494fed9c8195a084fbc',
    url: 'https://open.spotify.com/track/2XrR0OYUdNHPoenxWnLmME',
  },
  {
    id: '08GYLNhKthS3arMdXsveRI',
    title: 'Haseen',
    artist: 'Talwiinder, NDS, Rippy Grewal',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f11ce6fc02b56993d7e8995a',
    preview: 'https://p.scdn.co/mp3-preview/98f437618d5144f48a6e9490f0a268e380778a62',
    url: 'https://open.spotify.com/track/08GYLNhKthS3arMdXsveRI',
  },
];

export const MusicShelf = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [unavailableIds, setUnavailableIds] = useState<Record<string, boolean>>({});
  const [fallbackTrack, setFallbackTrack] = useState<PlaylistTrack | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cleanupListenersRef = useRef<(() => void) | null>(null);

  const stopCurrentAudio = useCallback(() => {
    if (cleanupListenersRef.current) {
      cleanupListenersRef.current();
      cleanupListenersRef.current = null;
    }

    const current = audioRef.current;
    audioRef.current = null;

    if (current) {
      current.pause();
      current.removeAttribute('src');
      current.load();
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCurrentAudio();
    };
  }, [stopCurrentAudio]);

  const markUnavailable = useCallback((track: PlaylistTrack) => {
    setPlayingId(null);
    setUnavailableIds((prev) => (prev[track.id] ? prev : { ...prev, [track.id]: true }));
    setFallbackTrack(track);
  }, []);

  const handleTrackClick = useCallback(
    (track: PlaylistTrack) => {
      // Clicking the currently playing track pauses and resets it
      if (playingId === track.id && audioRef.current) {
        stopCurrentAudio();
        setPlayingId(null);
        return;
      }

      // Stop any previously playing track
      stopCurrentAudio();

      // Handle missing or previously failed preview URL gracefully
      if (!track.preview || unavailableIds[track.id]) {
        markUnavailable(track);
        window.open(track.url, '_blank', 'noopener,noreferrer');
        return;
      }

      setFallbackTrack(null);

      const audio = new Audio(track.preview);
      audio.volume = 0.35;
      audio.preload = 'none';
      audioRef.current = audio;

      const handleEnded = () => {
        if (audioRef.current !== audio) return;
        stopCurrentAudio();
        setPlayingId(null);
      };

      const handleError = () => {
        if (audioRef.current !== audio) return;
        stopCurrentAudio();
        markUnavailable(track);
      };

      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('error', handleError);

      cleanupListenersRef.current = () => {
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('error', handleError);
      };

      audio
        .play()
        .then(() => {
          if (audioRef.current !== audio) return;
          setPlayingId(track.id);
        })
        .catch(() => {
          if (audioRef.current !== audio) return;
          stopCurrentAudio();
          markUnavailable(track);
        });
    },
    [markUnavailable, playingId, stopCurrentAudio, unavailableIds]
  );

  return (
    <section aria-labelledby="music-shelf-heading" className="space-y-4 font-hanken">
      <h3
        id="music-shelf-heading"
        className="text-base sm:text-[17px] font-semibold font-hanken text-foreground pt-4"
      >
        A bit more
      </h3>

      <p className="text-muted-foreground leading-relaxed text-[1rem]">
        Music and photography are two of my favorite mediums outside of code. I don&apos;t really
        stick to one genre so much as a mood that shifts every few days—from soulful acoustic tracks
        to upbeat late-night coding playlists. One of my most listened to artists at the moment is{' '}
        <a
          href={FAVORITE_ARTIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => tinyTick()}
          className="group inline-flex items-center gap-1.5 text-foreground/95 hover:text-foreground no-underline transition-colors"
        >
          <span className="w-[17px] h-[17px] rounded-[4px] overflow-hidden bg-muted border border-black/10 dark:border-white/10 inline-flex items-center justify-center align-middle shadow-xs transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110 motion-reduce:transition-none">
            <img
              src={FAVORITE_ARTIST_IMAGE}
              alt="Arijit Singh"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </span>
          <span className="text-foreground font-medium group-hover:opacity-80 transition-opacity">
            Arijit Singh
          </span>
        </a>
        .
      </p>

      <p className="text-muted-foreground leading-relaxed text-[1rem]">
        These are some of the tracks on repeat in my{' '}
        <a
          href={PLAYLIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => tinyTick()}
          className="text-[#059669] dark:text-[#00DC82] no-underline hover:opacity-80 transition-opacity"
        >
          Spotify playlist
        </a>
        :
      </p>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 pt-1">
        {TRACKS.map((track) => {
          const isPlaying = playingId === track.id;
          const isUnavailable = Boolean(unavailableIds[track.id]) || !track.preview;

          const actionLabel = isUnavailable
            ? `Open ${track.title} by ${track.artist} on Spotify (preview unavailable)`
            : `${isPlaying ? 'Pause' : 'Play preview for'} ${track.title} by ${track.artist}`;

          return (
            <Tooltip key={track.id}>
              <TooltipTrigger>
                <button
                  type="button"
                  onClick={() => handleTrackClick(track)}
                  onMouseEnter={() => tinyTick()}
                  aria-label={actionLabel}
                  aria-pressed={isUnavailable ? undefined : isPlaying}
                  className={cn(
                    'group relative w-full aspect-square rounded-[6px] border bg-neutral-100/90 dark:bg-[#161618] p-1.5 overflow-hidden cursor-pointer transition-all duration-300 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none',
                    isPlaying
                      ? 'border-[#1DB954]/70 ring-1 ring-[#1DB954]/40'
                      : 'border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25'
                  )}
                >
                  {/* Jewel-case top sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  />

                  {/* Circular Vinyl / CD Disc */}
                  <div
                    className={cn(
                      'relative w-full h-full rounded-full overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none',
                      isPlaying && 'motion-safe:animate-[spin_6s_linear_infinite]'
                    )}
                  >
                    <img
                      src={track.cover}
                      alt={`${track.title} — ${track.artist}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {/* Subtle radial disc glare */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_55%)]"
                    />

                    {/* Center CD hub + spindle hole */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] h-[26%] rounded-full bg-white/30 backdrop-blur-[2px] border border-white/45 flex items-center justify-center"
                    >
                      <span className="w-[46%] h-[46%] rounded-full bg-neutral-900 dark:bg-[#0d0d0f] border border-white/25" />
                    </span>
                  </div>

                  {/* Clean Play / Pause / Spotify state indicator */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 motion-reduce:transition-none',
                      isPlaying
                        ? 'opacity-100 bg-black/20'
                        : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 bg-black/25'
                    )}
                  >
                    <span className="w-7 h-7 rounded-full bg-neutral-900/85 text-white border border-white/20 flex items-center justify-center shadow-md backdrop-blur-[2px]">
                      {isUnavailable ? (
                        <ExternalLink className="w-3.5 h-3.5" />
                      ) : isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" />
                      )}
                    </span>
                  </span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="font-medium">{track.title}</p>
                <p className="text-[11px] opacity-75">
                  {track.artist}
                  {isPlaying ? ' • Playing' : isUnavailable ? ' • Open on Spotify' : ''}
                </p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>

      {fallbackTrack && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-black/10 dark:border-white/10 bg-neutral-100/80 dark:bg-[#161618] px-3 py-2 text-xs text-muted-foreground"
        >
          <span>
            Preview unavailable for{' '}
            <strong className="font-medium text-foreground">{fallbackTrack.title}</strong>.
          </span>
          <a
            href={fallbackTrack.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#059669] dark:text-[#00DC82] hover:opacity-80 transition-opacity no-underline"
          >
            Listen on Spotify
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
};
