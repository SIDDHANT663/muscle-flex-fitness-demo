import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Crosshair, Layers, MapPin, Minus, Plus } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const MAP_INSTANCE_ID = 'muscle-flex-club-map';

const PRIMARY_SEARCH_QUERY = `${BUSINESS_INFO.brandFull}, Agar Bazar, Prabhadevi, Mumbai`;
const FALLBACK_SEARCH_QUERY = `${BUSINESS_INFO.addressLine2}, ${BUSINESS_INFO.addressLine3}`;

interface ResolvedClubPlace {
  lat: number;
  lng: number;
  name: string;
  address: string;
  mapsUri: string;
}

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('429')
  );
}

const ClubMapInner: React.FC = () => {
  const loadingStatus = useApiLoadingStatus();
  const map = useMap(MAP_INSTANCE_ID);
  const placesLib = useMapsLibrary('places');

  const [clubPlace, setClubPlace] = useState<ResolvedClubPlace | null>(null);
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [infoOpen, setInfoOpen] = useState(false);
  const [lookupDone, setLookupDone] = useState(false);
  const [lookupError, setLookupError] = useState(false);

  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastFetchedQueryRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedClubPlace | null>;
  } | null>(null);

  // Resolve exact live coordinates & verified place details from Places API (New)
  useEffect(() => {
    if (!placesLib) return;
    const requestKey = PRIMARY_SEARCH_QUERY;
    if (lastFetchedQueryRef.current === requestKey) return;

    let cancelled = false;

    const searchOnce = async (textQuery: string): Promise<ResolvedClubPlace | null> => {
      const response = await placesLib.Place.searchByText({
        textQuery,
        fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
        maxResultCount: 1,
      });

      const found = response.places?.[0];
      const loc = found?.location;
      if (!found || !loc) return null;

      return {
        lat: loc.lat(),
        lng: loc.lng(),
        name: found.displayName || BUSINESS_INFO.brandFull,
        address: found.formattedAddress || BUSINESS_INFO.fullAddress,
        mapsUri: found.googleMapsURI || BUSINESS_INFO.googleMapsUrl,
      };
    };

    const runLookup = async (): Promise<ResolvedClubPlace | null> => {
      const primary = await searchOnce(PRIMARY_SEARCH_QUERY);
      if (primary) return primary;
      return searchOnce(FALLBACK_SEARCH_QUERY);
    };

    const activePromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { key: requestKey, promise: p };
            return p;
          })();

    activePromise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = requestKey;
        if (resolved) {
          setClubPlace(resolved);
          setLookupError(false);
        } else {
          setLookupError(true);
        }
        setLookupDone(true);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(true);
        setLookupDone(true);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  // Center map smoothly once live coordinates resolve
  useEffect(() => {
    if (!map || !clubPlace) return;
    map.setCenter({ lat: clubPlace.lat, lng: clubPlace.lng });
    map.setZoom(17);
  }, [map, clubPlace]);

  const handleZoomIn = useCallback(() => {
    if (!map) return;
    const current = map.getZoom() ?? 16;
    map.setZoom(Math.min(current + 1, 20));
  }, [map]);

  const handleZoomOut = useCallback(() => {
    if (!map) return;
    const current = map.getZoom() ?? 16;
    map.setZoom(Math.max(current - 1, 11));
  }, [map]);

  const handleRecenter = useCallback(() => {
    if (!map || !clubPlace) return;
    map.panTo({ lat: clubPlace.lat, lng: clubPlace.lng });
    map.setZoom(17);
  }, [map, clubPlace]);

  const handleToggleLayer = useCallback(() => {
    setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'));
  }, []);

  const hasApiFailure =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  if (hasApiFailure || (lookupDone && lookupError && !clubPlace)) {
    return (
      <div className="relative h-full min-h-[380px] lg:min-h-[430px] w-full rounded-2xl border border-[#343434] bg-[#171717] p-8 flex flex-col items-center justify-center text-center gap-5">
        <BrandLogo size="md" />
        <div className="space-y-2 max-w-sm">
          <p className="font-display text-base font-bold uppercase tracking-wide text-[#F5F2EA]">
            {BUSINESS_INFO.brandFull}
          </p>
          <p className="text-xs text-[#A6A19A] leading-relaxed">
            {BUSINESS_INFO.fullAddress}
          </p>
        </div>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] lg:h-full lg:min-h-[430px] w-full rounded-2xl overflow-hidden border border-[#343434] bg-[#171717] shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
      {/* Subtle Skeleton while live Places resolution completes */}
      {!clubPlace && (
        <div
          aria-busy="true"
          aria-label="Loading live map location"
          className="absolute inset-0 z-20 skeleton-shimmer flex items-center justify-center"
        >
          <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-2.5 text-xs font-mono text-[#E9DFC6]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Locating Muscle Flex...</span>
          </div>
        </div>
      )}

      {/* Real Interactive Google Map in Native Dark Theme */}
      {clubPlace && (
        <GoogleMap
          id={MAP_INSTANCE_ID}
          mapId="DEMO_MAP_ID"
          colorScheme="DARK"
          mapTypeId={mapTypeId}
          defaultCenter={{ lat: clubPlace.lat, lng: clubPlace.lng }}
          defaultZoom={17}
          gestureHandling="cooperative"
          disableDefaultUI={true}
          clickableIcons={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="h-full w-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={{ lat: clubPlace.lat, lng: clubPlace.lng }}
            title={clubPlace.name}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <div className="group/pin relative flex flex-col items-center cursor-pointer">
              {/* Warm Ivory Architectural Ring + Original Emblem */}
              <div className="relative p-1 rounded-full bg-[#171717] ring-2 ring-[#E9DFC6] shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition-transform duration-200 group-hover/pin:scale-105">
                <BrandLogo size="xs" priority className="ring-0 shadow-none" />
              </div>
              {/* Crisp Pin Pointer Tip */}
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#E9DFC6] -mt-[1px]" />
            </div>
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="bg-[#171717] text-[#F5F2EA] p-1 space-y-2">
                <p className="font-display text-xs font-bold uppercase tracking-wide text-[#E9DFC6]">
                  {clubPlace.name}
                </p>
                <p className="text-[11px] text-[#A6A19A] leading-relaxed">
                  {clubPlace.address}
                </p>
                <a
                  href={clubPlace.mapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-display font-bold uppercase tracking-[0.12em] text-[#E9DFC6] hover:text-[#F5F2EA] transition-colors pt-0.5"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      )}

      {/* Subtle Edge Blend Vignette (pointer-events-none; leaves bottom Google attribution clear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 shadow-[inset_0_24px_36px_rgba(17,17,17,0.45)]"
      />

      {/* Top-Left Compact Heritage Location Pill */}
      {clubPlace && (
        <div className="absolute top-3.5 left-3.5 z-10 max-w-[calc(100%-6.5rem)] glass-panel rounded-xl px-3.5 py-2.5 flex items-center gap-3">
          <div className="min-w-0">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#E9DFC6] truncate">
              {clubPlace.name}
            </p>
            <p className="text-[11px] text-[#A6A19A] truncate">
              S.K. Bole Road · Agar Bazar, Prabhadevi
            </p>
          </div>
          <a
            href={clubPlace.mapsUri}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open directions in Google Maps"
            className="h-8 w-8 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] text-[#171717] flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Top-Right Minimal Heritage Map Controls (Zoom, Recenter, Satellite Toggle) */}
      {clubPlace && (
        <div className="absolute top-3.5 right-3.5 z-10 flex flex-col gap-1.5">
          <div className="glass-panel rounded-xl overflow-hidden flex flex-col divide-y divide-[#A6A19A]/15">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in map"
              className="h-9 w-9 flex items-center justify-center text-[#F5F2EA] hover:bg-[#343434]/70 hover:text-[#E9DFC6] transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out map"
              className="h-9 w-9 flex items-center justify-center text-[#F5F2EA] hover:bg-[#343434]/70 hover:text-[#E9DFC6] transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Center map on Muscle Flex Fitness Club"
            title="Center on club"
            className="glass-panel h-9 w-9 rounded-xl flex items-center justify-center text-[#E9DFC6] hover:bg-[#343434]/80 transition-colors"
          >
            <Crosshair className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleToggleLayer}
            aria-label={
              mapTypeId === 'roadmap' ? 'Switch to satellite view' : 'Switch to dark map view'
            }
            title={mapTypeId === 'roadmap' ? 'Satellite view' : 'Dark map view'}
            className={`h-9 w-9 rounded-xl flex items-center justify-center transition-colors ${
              mapTypeId === 'hybrid'
                ? 'bg-[#E9DFC6] text-[#171717] border border-[#E9DFC6] shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                : 'glass-panel text-[#F5F2EA] hover:bg-[#343434]/80 hover:text-[#E9DFC6]'
            }`}
          >
            <Layers className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export const ClubLocationMap: React.FC = () => {
  if (!MAPS_API_KEY) {
    return (
      <div className="relative h-full min-h-[380px] lg:min-h-[430px] w-full rounded-2xl border border-[#343434] bg-[#171717] p-8 flex flex-col items-center justify-center text-center gap-4">
        <BrandLogo size="md" />
        <p className="font-display text-sm font-bold uppercase tracking-wide text-[#F5F2EA]">
          {BUSINESS_INFO.brandFull}
        </p>
        <p className="text-xs text-[#A6A19A] max-w-xs">{BUSINESS_INFO.fullAddress}</p>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
      <ClubMapInner />
    </APIProvider>
  );
};
