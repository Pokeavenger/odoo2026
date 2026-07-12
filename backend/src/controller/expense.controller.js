import * as expenseRepository from '../repository/expense.repository.js';

export async function getAllExpenses(req, res, next) {
  try {
    const expenses = await expenseRepository.findAll();
    return res.status(200).json(expenses);
  } catch (error) {
    next(error);
  }
}

export async function getExpenseById(req, res, next) {
  try {
    const expense = await expenseRepository.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    return res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
}

export async function createExpense(req, res, next) {
  try {
    const { vehicle_id, expense_type, amount, expense_date, description } = req.body;
    const expense = await expenseRepository.create({
      vehicleId: vehicle_id,
      expenseType: expense_type,
      amount,
      expenseDate: expense_date,
      description
    });
    return res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
}

export async function updateExpense(req, res, next) {
  try {
    const existing = await expenseRepository.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    const { vehicle_id, expense_type, amount, expense_date, description } = req.body;
    const expense = await expenseRepository.update(req.params.id, {
      vehicleId: vehicle_id,
      expenseType: expense_type || existing.expense_type,
      amount: amount !== undefined ? amount : existing.amount,
      expenseDate: expense_date || existing.expense_date,
      description: description !== undefined ? description : existing.description
    });
    return res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
}

export async function deleteExpense(req, res, next) {
  try {
    const expense = await expenseRepository.remove(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    return res.status(200).json({ message: 'Expense deleted successfully', expense_id: expense.expense_id });
  } catch (error) {
    next(error);
  }
}
