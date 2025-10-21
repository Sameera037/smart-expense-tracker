import React, { useEffect, useState } from 'react';
import API from '../api';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './Dashboard.css'; // Add this

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) window.location.href = '/login';
    else fetchExpenses();
  }, [token]);

  const fetchExpenses = async () => {
    try {
      const res = await API.get('/expenses', { headers: { Authorization: 'Bearer ' + token }});
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch expenses');
    }
  }

  const addExpense = async (e) => {
    e.preventDefault();
    try {
      await API.post('/expenses', { title, amount: Number(amount), category }, { headers: { Authorization: 'Bearer ' + token }});
      setTitle(''); setAmount(''); setCategory('');
      fetchExpenses();
    } catch (err) { console.error(err); alert('Failed to add expense'); }
  }

  const deleteExpense = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await API.delete('/expenses/' + id, { headers: { Authorization: 'Bearer ' + token }});
      fetchExpenses();
    } catch (err) { console.error(err); alert('Failed to delete expense'); }
  }

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  // Chart data
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category || 'Other'] = (acc[e.category || 'Other'] || 0) + e.amount;
    return acc;
  }, {});
  const labels = Object.keys(byCategory);
  const data = {
    labels,
    datasets: [{ label: 'Expenses', data: labels.map(l => byCategory[l]), backgroundColor: 'rgba(75,192,192,0.6)' }]
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Dashboard</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <form onSubmit={addExpense} className="add-form">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
        <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" type="number" required />
        <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" />
        <button type="submit">Add</button>
      </form>

      <div className="lists">
        <div className="list">
          <h3>Expenses</h3>
          <ul>
            {expenses.map(exp => (
              <li key={exp._id}>
                <b>{exp.title}</b> — ₹{exp.amount} <small>({exp.category || 'Other'})</small>
                <button onClick={() => deleteExpense(exp._id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="chart">
          <h3>By Category</h3>
          {expenses.length > 0 ? <Bar data={data} /> : <p>No expenses yet</p>}
        </div>
      </div>
    </div>
  );
}


