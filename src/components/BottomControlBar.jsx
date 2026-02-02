
import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Home, Calendar, Send } from 'lucide-react';

const BottomControlBar = ({ currentPage, onNavigate, onAdd }) => {
    const [text, setText] = useState('');

    const navItems = [
        { id: 'home', icon: Home, label: '待办' },
        { id: 'calendar', icon: Calendar, label: '归档' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && onAdd) {
            onAdd(text);
            setText('');
        }
    };

    return (
        <div
            style={{
                position: 'fixed',
                bottom: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '400px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                zIndex: 100
            }}
        >
            {/* Input Section - Only for Home Page */}
            <AnimatePresence>
                {currentPage === 'home' && (
                    <Motion.form
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        onSubmit={handleSubmit}
                        className="glass-panel"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '8px 12px',
                            gap: '12px',
                            background: 'rgba(30, 41, 59, 0.7)',
                            backdropFilter: 'blur(16px)',
                            WebkitBackdropFilter: 'blur(16px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '20px',
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                        }}
                    >
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="输入待办项..."
                            style={{
                                flex: 1,
                                background: 'none',
                                border: 'none',
                                outline: 'none',
                                color: 'white',
                                fontSize: '1rem',
                                padding: '8px 4px'
                            }}
                        />
                        <button
                            type="submit"
                            disabled={!text.trim()}
                            style={{
                                background: text.trim() ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
                                border: 'none',
                                borderRadius: '12px',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: text.trim() ? 'pointer' : 'default',
                                transition: 'all 0.3s ease',
                                transform: text.trim() ? 'scale(1)' : 'scale(0.9)'
                            }}
                        >
                            <Send size={16} color="white" />
                        </button>
                    </Motion.form>
                )}
            </AnimatePresence>

            {/* Nav Section */}
            <nav
                style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    padding: '6px',
                    borderRadius: '20px',
                    background: 'rgba(30, 41, 59, 0.85)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5)'
                }}
            >
                {navItems.map(item => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                        <Motion.button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: 'none',
                                border: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '2px',
                                cursor: 'pointer',
                                padding: '6px 20px',
                                borderRadius: '14px',
                                position: 'relative',
                                flex: 1
                            }}
                        >
                            {isActive && (
                                <Motion.div
                                    layoutId="activeTab"
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(168, 85, 247, 0.2)',
                                        borderRadius: '14px',
                                        border: '1px solid rgba(168, 85, 247, 0.3)'
                                    }}
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <Icon
                                size={20}
                                color={isActive ? '#d8b4fe' : '#94a3b8'}
                                style={{ position: 'relative', zIndex: 1 }}
                            />
                            <span style={{
                                fontSize: '0.7rem',
                                color: isActive ? '#d8b4fe' : '#94a3b8',
                                fontWeight: isActive ? 600 : 400,
                                position: 'relative',
                                zIndex: 1
                            }}>
                                {item.label}
                            </span>
                        </Motion.button>
                    );
                })}
            </nav>
        </div>
    );
};

export default BottomControlBar;
