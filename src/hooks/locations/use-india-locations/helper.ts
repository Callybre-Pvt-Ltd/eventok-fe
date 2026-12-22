import { useQuery } from '@tanstack/react-query';

/** The city list is a separate download, fetched only by pages with a city field. */
export function useIndiaLocations() {
  const { data, isLoading } = useQuery({
    queryKey: ['india-locations'],
    queryFn: async () => {
      const [{ getAllStates }, { buildCityOptions }] = await Promise.all([
        import('@/constants/indiaLocations'),
        import('@/utils/locations/city-options'),
      ]);
      return {
        states: getAllStates().map(({ name }) => ({
          value: name,
          label: name,
        })),
        ...buildCityOptions(),
      };
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return {
    isLoading,
    states: data?.states ?? [],
    popular: data?.popular ?? [],
    others: data?.others ?? [],
  };
}
