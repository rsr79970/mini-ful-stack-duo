import { useEffect, useState } from 'react';
import { api } from './api/api';

function App() {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    const getUsers = async () => {
        try {
            const { data } = await api.get('/api/users');
            console.log(data);
            setUsers(data);
        } catch (error) {
            console.error('Ошибка:', error);
        }
    }

    const createUser = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/api/users', formData);
            console.log('Создан:', data);
            setUsers([...users, data]);
            setFormData({ name: '', email: '' });
        } catch (error) {
            console.error('Ошибка:', error);
        }
    }

    const deleteUser = async (id) => {
        try {
            await api.delete(`/api/users/${id}`);
            setUsers(users.filter(user => user.id !== id));
        } catch (error) {
            console.error('Ошибка:', error);
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    useEffect(() => {
        getUsers();
    }, []);

    return (
        <div className="container">
            <div className="wrapper">
                <h1 className="title">👥 Управление пользователями</h1>
                
                <div className="form-card">
                    <h2 className="form-title">✨ Добавить пользователя</h2>
                    <form onSubmit={createUser} className="form">
                        <input
                            type="text"
                            name="name"
                            placeholder="Введите имя"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Введите email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                        <button type="submit" className="button">
                            Добавить пользователя
                        </button>
                    </form>
                </div>

                <div className="users-card">
                    <h2 className="users-title">📋 Список пользователей</h2>
                    {users.length === 0 ? (
                        <p className="empty-text">Пока нет пользователей...</p>
                    ) : (
                        <div className="users-list">
                            {users.map(user => (
                                <div key={user.id} className="user-item">
                                    <div className="user-info">
                                        <div className="user-name">{user.name}</div>
                                        <div className="user-email">{user.email}</div>
                                    </div>
                                    <button 
                                        onClick={() => deleteUser(user.id)}
                                        className="delete-button"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;