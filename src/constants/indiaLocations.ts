import { INDIA_CITIES } from './indiaCities';

export interface CityData {
  id: string;
  name: string;
  stateId: string;
}

export interface StateData {
  id: string;
  name: string;
  cities: CityData[];
}

/** "Bengaluru (Bangalore)" is stored and compared as "Bengaluru". */
export const plainCityName = (name: string): string =>
  name.replace(/\s*\(.*\)$/, '');

const toId = (name: string): string =>
  plainCityName(name)
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const INDIA_LOCATIONS: StateData[] = Object.entries(INDIA_CITIES).map(
  ([state, cities]) => {
    const stateId = toId(state);
    return {
      id: stateId,
      name: state,
      cities: cities
        .split('|')
        .map(name => ({ id: toId(name), name, stateId })),
    };
  },
);

export function getAllStates(): { id: string; name: string }[] {
  return INDIA_LOCATIONS.map(s => ({ id: s.id, name: s.name }));
}

export function getCitiesByState(
  stateIdOrName: string,
): { id: string; name: string; state_id: string }[] {
  if (!stateIdOrName) return [];
  const normalized = stateIdOrName.trim().toLowerCase();
  const matched = INDIA_LOCATIONS.find(
    s => s.id === normalized || s.name.toLowerCase() === normalized,
  );
  if (!matched) return [];
  return matched.cities.map(c => ({
    id: c.id,
    name: c.name,
    state_id: matched.id,
  }));
}

export function findCity(
  cityIdOrName: string,
): { city: CityData; state: StateData } | undefined {
  if (!cityIdOrName) return undefined;
  const normalized = cityIdOrName.trim().toLowerCase();
  for (const state of INDIA_LOCATIONS) {
    const city = state.cities.find(
      c => c.id === normalized || c.name.toLowerCase() === normalized,
    );
    if (city) {
      return { city, state };
    }
  }
  return undefined;
}
