export function useMaintenance() {
  return {
    maintenanceLogs: [],
    loading: false,
    fetchMaintenanceLogs: async () => {},
    createMaintenanceLog: async (data) => {},
    updateMaintenanceLog: async (id, data) => {},
    deleteMaintenanceLog: async (id) => {},
  };
}
export default useMaintenance;
