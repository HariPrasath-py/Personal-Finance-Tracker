import { useState, useEffect } from 'react';
import api from '../services/api';
import TransactionForm from '../components/TransactionForm';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [report, setReport] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [transRes, reportRes] = await Promise.all([
                api.get('/transactions'),
                api.get('/reports/monthly')
            ]);
            setTransactions(transRes.data);
            setReport(reportRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const chartData = report ? {
        labels: Object.keys(report.expenseByCategory),
        datasets: [
            {
                data: Object.values(report.expenseByCategory),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40',
                ],
            },
        ],
    } : null;

    return (
        <div>
            <h1 className="mb-6" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Dashboard</h1>

            <div className="flex space-x-4 mb-6">
                <div className="card" style={{ flex: 1, textAlign: 'center' }}>
                    <h3 style={{ color: '#4b5563', marginBottom: '0.5rem' }}>Total Income</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>
                        ${report?.totalIncome?.toFixed(2) || '0.00'}
                    </p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center' }}>
                    <h3 style={{ color: '#4b5563', marginBottom: '0.5rem' }}>Total Expense</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ef4444' }}>
                        ${report?.totalExpense?.toFixed(2) || '0.00'}
                    </p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center' }}>
                    <h3 style={{ color: '#4b5563', marginBottom: '0.5rem' }}>Net Savings</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>
                        ${report?.netSavings?.toFixed(2) || '0.00'}
                    </p>
                </div>
            </div>

            <div className="flex space-x-6">
                <div style={{ flex: 2 }}>
                    <TransactionForm onTransactionAdded={fetchData} />

                    <div className="card">
                        <h3 className="mb-4" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Recent Transactions</h3>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
                                        <th style={{ padding: '0.75rem' }}>Date</th>
                                        <th style={{ padding: '0.75rem' }}>Description</th>
                                        <th style={{ padding: '0.75rem' }}>Category</th>
                                        <th style={{ padding: '0.75rem', textAlign: 'right' }}>Amount</th>
                                        <th style={{ padding: '0.75rem' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.map(t => (
                                        <tr key={t.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                            <td style={{ padding: '0.75rem' }}>{t.date}</td>
                                            <td style={{ padding: '0.75rem' }}>{t.description}</td>
                                            <td style={{ padding: '0.75rem' }}>
                                                <span style={{
                                                    padding: '0.25rem 0.5rem',
                                                    borderRadius: '9999px',
                                                    fontSize: '0.75rem',
                                                    backgroundColor: t.category?.type === 'INCOME' ? '#d1fae5' : '#fee2e2',
                                                    color: t.category?.type === 'INCOME' ? '#065f46' : '#991b1b'
                                                }}>
                                                    {t.category?.name}
                                                </span>
                                            </td>
                                            <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: '500', color: t.category?.type === 'INCOME' ? '#10b981' : '#ef4444' }}>
                                                {t.category?.type === 'INCOME' ? '+' : '-'}${t.amount.toFixed(2)}
                                            </td>
                                            <td style={{ padding: '0.75rem' }}>
                                                <button
                                                    onClick={async () => {
                                                        await api.delete(`/transactions/${t.id}`);
                                                        fetchData();
                                                    }}
                                                    style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {transactions.length === 0 && (
                                        <tr>
                                            <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                                                No transactions found. Add one above!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <div className="card">
                        <h3 className="mb-4" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Expenses by Category</h3>
                        {chartData && Object.keys(report?.expenseByCategory || {}).length > 0 ? (
                            <Doughnut data={chartData} />
                        ) : (
                            <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>No expense data to display</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
