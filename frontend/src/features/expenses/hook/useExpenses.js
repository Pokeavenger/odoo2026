export function useExpenses() {
  return {
    expenses: [],
    loading: false,
    fetchExpenses: async () => {},
    createExpense: async (data) => {},
    updateExpense: async (id, data) => {},
    deleteExpense: async (id) => {},
  };
}
export default useExpenses;
