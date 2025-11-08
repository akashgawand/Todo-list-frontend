import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext.jsx';
import { useAuth } from './context/useAuth';
import TodoList from './components/TodoList';
import ListForm from './components/ListForm';
import Login from './components/Login';
import Register from './components/Register';
import UserProfile from './components/UserProfile';
import * as api from './services/api';
import './App.css';



function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

function AppContent() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingList, setEditingList] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAuth, setShowAuth] = useState('login');
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchLists();
    }
  }, [isAuthenticated]);

  const fetchLists = async () => {
    try {
      setLoading(true);
      const response = await api.getAllLists();
      setLists(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch lists');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async (formData) => {
    try {
      await api.createList(formData);
      fetchLists();
      setShowForm(false);
    } catch (err) {
      setError('Failed to create list');
      console.error(err);
    }
  };

  const handleUpdateList = async (formData) => {
    try {
      await api.updateList(editingList.id, formData);
      fetchLists();
      setShowForm(false);
      setEditingList(null);
    } catch (err) {
      setError('Failed to update list');
      console.error(err);
    }
  };

  const handleDeleteList = async (id) => {
    if (window.confirm('Delete this list and all its todos?')) {
      try {
        await api.deleteList(id);
        fetchLists();
      } catch (err) {
        setError('Failed to delete list');
        console.error(err);
      }
    }
  };

  const handleAddTodo = async (listId, todoData) => {
    try {
      await api.addTodoItem(listId, todoData);
      fetchLists();
    } catch (err) {
      setError('Failed to add todo');
      console.error(err);
    }
  };

  const handleUpdateTodo = async (todoId, todoData) => {
    try {
      await api.updateTodoItem(todoId, todoData);
      fetchLists();
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    try {
      await api.deleteTodoItem(todoId);
      fetchLists();
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  const openEditForm = (list) => {
    setEditingList(list);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingList(null);
  };

  const filteredLists = lists.filter(list =>
    list.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    list.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (authLoading) {
    return <div className="loading">Loading...</div>;
  }

  // Show auth screens if not authenticated
  if (!isAuthenticated) {
    return showAuth === 'login' ? (
      <Login onSwitchToRegister={() => setShowAuth('register')} />
    ) : (
      <Register onSwitchToLogin={() => setShowAuth('login')} />
    );
  }

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="app">
      <header className="header">
        <h1>Todo Manager</h1>
        <div className="header-actions">
          <button onClick={() => setShowProfile(true)} className="btn-secondary">
            {user?.name}
          </button>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + New List
          </button>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="search-container">
        <input
          type="text"
          placeholder="Search lists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="lists-grid">
        {filteredLists.length > 0 ? (
          filteredLists.map((list) => (
            <TodoList
              key={list.id}
              list={list}
              onEdit={openEditForm}
              onDelete={handleDeleteList}
              onAddTodo={handleAddTodo}
              onUpdateTodo={handleUpdateTodo}
              onDeleteTodo={handleDeleteTodo}
            />
          ))
        ) : (
          <p className="empty-state">No lists found. Create your first list!</p>
        )}
      </div>

      {showForm && (
        <ListForm
          list={editingList}
          onSubmit={editingList ? handleUpdateList : handleCreateList}
          onCancel={closeForm}
        />
      )}

      {showProfile && (
        <UserProfile onClose={() => setShowProfile(false)} />
      )}
    </div>
  );
}
