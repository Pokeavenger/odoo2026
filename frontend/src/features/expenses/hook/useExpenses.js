import { useState, useCallback } from 'react';
import {
  getExpensesApi,
  createExpenseApi,
  updateExpenseApi,
  deleteExpenseApi
} from '../services/expenses.api.js';
import { toast } from 'react-toastify';

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchExpenses = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getExpensesApi();
      setExpenses(data || []);
    } catch (err) {
      toast.error('Failed to load operational expenses');
    } finally {
      setLoading(false);
    }
  }, []);

  const createExpense = useCallback(async (expenseData) => {
    try {
      setLoading(true);
      const newExpense = await createExpenseApi(expenseData);
      setExpenses((prev) => [newExpense, ...prev]);
      toast.success('Operational expense recorded');
      return newExpense;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to record operational expense';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateExpense = useCallback(async (id, expenseData) => {
    try {
      setLoading(true);
      const updated = await updateExpenseApi(id, expenseData);
      setExpenses((prev) => prev.map((e) => (e.expense_id === id ? updated : e)));
      toast.success('Expense record updated successfully');
      return updated;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update expense record';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteExpense = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteExpenseApi(id);
      setExpenses((prev) => prev.filter((e) => e.expense_id !== id));
      toast.success('Expense record removed');
    } catch (err) {
      toast.error('Failed to delete expense record');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    expenses,
    loading,
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  };
}

export default useExpenses;
