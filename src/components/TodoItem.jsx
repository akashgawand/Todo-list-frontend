import { useState } from 'react';

export default function TodoItem({ todo, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(todo.title);

    const handleToggle = () => {
        onUpdate(todo.id, { ...todo, isCompleted: !todo.isCompleted });
    };

    const handleUpdate = () => {
        if (title.trim()) {
            onUpdate(todo.id, { ...todo, title });
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setTitle(todo.title);
        setIsEditing(false);
    };

    return (
        <div className="todo-item">
            <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={handleToggle}
                className="checkbox"
            />

            {isEditing ? (
                <div className="edit-mode">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleUpdate()}
                        autoFocus
                    />
                    <button onClick={handleUpdate} className="btn-icon">✓</button>
                    <button onClick={handleCancel} className="btn-icon">✕</button>
                </div>
            ) : (
                <>
                    <span className={todo.isCompleted ? 'completed' : ''}>
                        {todo.title}
                    </span>
                    <div className="actions">
                        <button onClick={() => setIsEditing(true)} className="btn-icon">✏️</button>
                        <button onClick={() => onDelete(todo.id)} className="btn-icon">🗑️</button>
                    </div>
                </>
            )}
        </div>
    );
}
