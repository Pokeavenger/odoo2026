export function useDrivers() {
  return {
    drivers: [],
    loading: false,
    fetchDrivers: async () => {},
    createDriver: async (data) => {},
    updateDriver: async (id, data) => {},
    deleteDriver: async (id) => {},
  };
}
export default useDrivers;
