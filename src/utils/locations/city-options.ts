import {
  INDIA_LOCATIONS,
  plainCityName,
  type StateData,
} from '@/constants/indiaLocations';

export interface CityOption {
  /** What the booking or profile stores. */
  value: string;
  label: string;
  state: string;
  /** Lower is better known within its state. */
  rank: number;
}

/** Shown first, before anything is typed. */
const POPULAR_CITIES: readonly [city: string, state: string][] = [
  ['Mumbai', 'Maharashtra'],
  ['Delhi', 'Delhi'],
  ['Bengaluru', 'Karnataka'],
  ['Hyderabad', 'Telangana'],
  ['Ahmedabad', 'Gujarat'],
  ['Chennai', 'Tamil Nadu'],
  ['Kolkata', 'West Bengal'],
  ['Pune', 'Maharashtra'],
  ['Jaipur', 'Rajasthan'],
  ['Udaipur', 'Rajasthan'],
  ['Indore', 'Madhya Pradesh'],
  ['Bhopal', 'Madhya Pradesh'],
  ['Lucknow', 'Uttar Pradesh'],
  ['Surat', 'Gujarat'],
];

/** Every city once. A name used in two states carries its state, so the vendor knows which. */
export function buildCityOptions(locations: StateData[] = INDIA_LOCATIONS): {
  popular: CityOption[];
  others: CityOption[];
} {
  const taken = new Set<string>();
  const toOption = (name: string, state: string, rank: number): CityOption => {
    const plain = plainCityName(name);
    const value = taken.has(plain) ? `${plain}, ${state}` : plain;
    taken.add(value);
    return {
      value,
      label: name === state ? name : `${name}, ${state}`,
      state,
      rank,
    };
  };

  const popular = POPULAR_CITIES.map(([city, state]) => {
    const listed = locations
      .find(item => item.name === state)
      ?.cities.find(item => plainCityName(item.name) === city);
    return toOption(listed?.name ?? city, state, -1);
  });
  const popularKeys = new Set(popular.map(o => `${o.value}|${o.state}`));
  // Best known first, so plain "Kota" is the one in Rajasthan.
  const others = locations
    .flatMap(state =>
      state.cities.map((city, rank) => ({
        name: city.name,
        state: state.name,
        rank,
      })),
    )
    .filter(
      city => !popularKeys.has(`${plainCityName(city.name)}|${city.state}`),
    )
    .sort((a, b) => a.rank - b.rank)
    .map(city => toOption(city.name, city.state, city.rank))
    .sort((a, b) => a.label.localeCompare(b.label));

  return { popular, others };
}

/** True when any word of the label starts with what was typed: "bang" finds Bengaluru (Bangalore). */
function matchesCity(typed: string, label: string): boolean {
  const term = typed.trim().toLowerCase();
  const text = label.toLowerCase();
  return (
    text.startsWith(term) ||
    text.includes(` ${term}`) ||
    text.includes(`(${term}`) ||
    text.includes(`-${term}`)
  );
}

/** What was typed, best answer first: names that start with it, then the better known. */
export function searchCities(
  typed: string,
  options: CityOption[],
): CityOption[] {
  const term = typed.trim().toLowerCase();
  if (!term) return options;
  const late = (option: CityOption) =>
    Number(!option.label.toLowerCase().startsWith(term));
  return options
    .filter(option => matchesCity(term, option.label))
    .sort((a, b) => late(a) - late(b) || a.rank - b.rank);
}
