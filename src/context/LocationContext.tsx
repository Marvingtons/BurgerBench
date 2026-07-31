"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getLocation, isLocationId, type Location, type LocationId } from "@/data/locations";

const STORAGE_KEY = "bb:location";
const DEFAULT_LOCATION: LocationId = "escondido";

type LocationContextValue = {
  locationId: LocationId;
  location: Location;
  setLocationId: (id: LocationId) => void;
  /** False until the stored preference has been read — lets UI avoid flicker. */
  hydrated: boolean;
};

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [locationId, setLocation] = useState<LocationId>(DEFAULT_LOCATION);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLocationId(stored)) setLocation(stored);
    } catch {
      // Private browsing or blocked storage — the default is fine.
    }
    setHydrated(true);
  }, []);

  const setLocationId = useCallback((id: LocationId) => {
    setLocation(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Non-fatal: the choice just won't survive a reload.
    }
  }, []);

  const value = useMemo<LocationContextValue>(
    () => ({ locationId, location: getLocation(locationId), setLocationId, hydrated }),
    [locationId, setLocationId, hydrated],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used inside <LocationProvider>");
  return ctx;
}
