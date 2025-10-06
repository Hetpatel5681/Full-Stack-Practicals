import React, { useState } from 'react';

function TodoItem({ todo, index, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(index, editText);
            setIsEditing(false);
        }
    };

    return (
        <div className="todo-item">
            {isEditing ? (
                <>
                    <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="edit-input"
                    />
                    <button onClick={handleSave} className="save-btn">Save</button>
                </>
            ) : (
                <>
                    <span>{todo.text}</span>
                    <div className="actions">
                        <button onClick={() => setIsEditing(true)}>✏️</button>
                        <button onClick={() => onDelete(index)}>🗑️</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TodoItem;
