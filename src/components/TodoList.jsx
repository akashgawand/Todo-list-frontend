import { useState } from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ list, onEdit, onDelete, onAddTodo, onUpdateTodo, onDeleteTodo }) {
    const [newTodoTitle, setNewTodoTitle] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (newTodoTitle.trim()) {
            onAddTodo(list.id, { title: newTodoTitle });
            setNewTodoTitle('');
            setShowAddForm(false);
        }
    };

    return (
        <div className="list-card" style={{ borderLeft: `4px solid ${list.color}` }}>
            <div className="list-header" style={{ backgroundColor: `${list.color}20` }}>
                <div>
                    <h3>{list.title}</h3>
                    {list.description && <p className="description">{list.description}</p>}
                </div>
                <div className="list-actions">
                    <button onClick={() => onEdit(list)} className="btn-icon">✏️</button>
                    <button onClick={() => onDelete(list.id)} className="btn-icon">🗑️</button>
                </div>
            </div>

            <div className="todos-container">
                {list.todos && list.todos.length > 0 ? (
                    list.todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onUpdate={onUpdateTodo}
                            onDelete={onDeleteTodo}
                        />
                    ))
                ) : (
                    <p className="empty-message">No todos yet</p>
                )}

                {showAddForm ? (
                    <form onSubmit={handleAddTodo} className="add-todo-form">
                        <input
                            type="text"
                            value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                            placeholder="Enter todo..."
                            autoFocus
                        />
                        <button type="submit" className="btn-small">Add</button>
                        <button type="button" onClick={() => setShowAddForm(false)} className="btn-small">Cancel</button>
                    </form>
                ) : (
                    <button onClick={() => setShowAddForm(true)} className="btn-add-todo">
                        + Add Todo
                    </button>
                )}
            </div>
        </div>
    );
}
