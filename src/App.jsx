import React, { useState, useEffect } from 'react';
import Expense from './components/expense';
import './App.css';

const App = () => {
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Groceries', amount: 85.50, category: 'Food', date: '2024-01-15' },
    { id: 2, title: 'Gas', amount: 45.20, category: 'Transportation', date: '2024-01-14' },
    { id: 3, title: 'Netflix', amount: 15.99, category: 'Entertainment', date: '2024-01-13' }
  ]);
  
  const [filteredExpenses, setFilteredExpenses] = useState(expenses);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let filtered = expenses;
    
    if (filterCategory !== 'All') {
      filtered = filtered.filter(expense => expense.category === filterCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(expense => 
        expense.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredExpenses(filtered);
  }, [expenses, filterCategory, searchTerm]);

  const addExpense = (newExpense) => {
    const expense = {
      id: Date.now(),
      ...newExpense,
      amount: parseFloat(newExpense.amount)
    };
    setExpenses(prev => [expense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const editExpense = (id, updatedExpense) => {
    setExpenses(prev => 
      prev.map(expense => 
        expense.id === id 
          ? { ...expense, ...updatedExpense, amount: parseFloat(updatedExpense.amount) }
          : expense
      )
    );
  };

  const getTotalExpenses = () => {
    return filteredExpenses.reduce((total, expense) => total + expense.amount, 0).toFixed(2);
  };

  const categories = ['All', 'Food', 'Transportation', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Other'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
            💰 Expense Tracker
          </h1>
          
          {/* Summary Card */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 mb-8 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold opacity-90">Total Expenses</h2>
                <p className="text-3xl font-bold">${getTotalExpenses()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Total Items</p>
                <p className="text-2xl font-bold">{filteredExpenses.length}</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <Expense 
            expenses={filteredExpenses}
            onAddExpense={addExpense}
            onDeleteExpense={deleteExpense}
            onEditExpense={editExpense}
            categories={categories.filter(cat => cat !== 'All')}
          />
        </div>
      </div>
    </div>
  );
};

export default App;