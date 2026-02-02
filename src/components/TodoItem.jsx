import React from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    // Assuming formattedDate is defined elsewhere or should be added.
    const formattedDate = todo.createdDate || '';

    return (
        <Motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                marginBottom: '8px'
            }}
        >
            <button
                onClick={onToggle}
                style={{
                    marginTop: '2px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: todo.completed ? 'var(--success)' : 'var(--text-secondary)',
                    opacity: 0.8,
                    transition: 'all 0.2s'
                }}
            >
                {todo.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
            </button>

            <div
                className="glass-panel"
                style={{
                    flex: 1,
                    padding: '12px 16px',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Timestamp */}
                <span style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '4px',
                    display: 'block'
                }}>
                    {formattedDate} {todo.timestamp}
                </span>

                <p style={{
                    fontSize: '1rem',
                    lineHeight: '1.5',
                    color: todo.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textDecoration: todo.completed ? 'line-through' : 'none'
                }}>
                    {todo.text}
                </p>

                {/* Delete Button - Only shows on hover (or simplified for mobile) */}
                <button
                    onClick={onDelete}
                    style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        padding: '4px',
                        opacity: 0.6
                    }}
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </Motion.div>
    );
};

export default TodoItem;
