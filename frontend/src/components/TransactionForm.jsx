import { useState, useEffect } from 'react';
import api from '../services/api';

const TransactionForm = ({ onTransactionAdded }) => {
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [categoryId, setCategoryId] = useState('');
    const [categories, setCategories] = useState([]);
    const [type, setType] = useState('EXPENSE'); // INCOME or EXPENSE

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // If category doesn't exist, create it first (simplified flow)
            // Ideally we should have a separate category management, but for now let's assume user selects from existing or we auto-create
            // For this MVP, let's just use existing categories or create a default one if empty

            let catId = categoryId;
            if (!catId) {
                // Create a default category if none selected
                const newCat = await api.post('/categories', { name: 'General', type });
                catId = newCat.data.id;
            }

            await api.post('/transactions', {
                amount: parseFloat(amount),
                description,
                date,
                category: { id: catId }
            });

            setAmount('');
            setDescription('');
            setDate(new Date().toISOString().split('T')[0]);
            onTransactionAdded();
        } catch (error) {
            console.error('Error adding transaction:', error);
        }
    };

    const filteredCategories = categories.filter(c => c.type === type);

    return (
        <div className="card mb-6">
            <h3 className="mb-4" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Add Transaction</h3>
            <form onSubmit={handleSubmit}>
                <div className="flex space-x-4 mb-4">
                    <div style={{ flex: 1 }}>
                        <label className="form-label">Type</label>
                        <select
                            className="form-input"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="EXPENSE">Expense</option>
                            <option value="INCOME">Income</option>
                        </select>
                    </div>
                    <div style={{ flex: 1 }}>
                        <label className="form-label">Category</label>
                        <select
                            className="form-input"
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                        >
                            <option value="">Select Category</option>
                            {filteredCategories.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex space-x-4 mb-4">
                    <div style={{ flex: 1 }}>
                        <label className="form-label">Amount</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-input"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            className="form-input"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                </div>
                <div className="form-group mb-4">
                    <label className="form-label">Description</label>
                    <input
                        type="text"
                        className="form-input"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary">Add Transaction</button>
            </form>
        </div>
    );
};

export default TransactionForm;
