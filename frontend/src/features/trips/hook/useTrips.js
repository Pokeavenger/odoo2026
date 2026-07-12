export function useTrips() {
  return {
    trips: [],
    loading: false,
    fetchTrips: async () => {},
    createTrip: async (data) => {},
    updateTrip: async (id, data) => {},
    updateTripStatus: async (id, data) => {},
    deleteTrip: async (id) => {},
  };
}
export default useTrips;
