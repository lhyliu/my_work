import { useState, useRef, useEffect, useMemo } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import TodoItem from '../components/TodoItem';

const HomePage = ({ todos, onToggle, onDelete }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const scrollRef = useRef(null);

    const pendingTodos = useMemo(() => todos.filter(t => !t.completed), [todos]);
    const completedTodos = useMemo(() => todos.filter(t => t.completed), [todos]);

    // Auto-scroll to bottom when new pending todos are added
    useEffect(() => {
        if (scrollRef.current) {
            setTimeout(() => {
                if (scrollRef.current) {
                    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                }
            }, 100);
        }
    }, [todos.length]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', position: 'relative' }}>
            <header style={{ padding: '4px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="glass-panel" style={{ padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageSquare size={24} color="#a855f7" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>待办清单</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>通过聊天的形式记录你的计划</p>
                </div>
            </header>

            <main
                ref={scrollRef}
                className="custom-scrollbar"
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '0 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                }}
            >
                <AnimatePresence initial={false}>
                    {pendingTodos.length === 0 && completedTodos.length === 0 ? (
                        <Motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}
                        >
                            <p>还没有任务，发送一条消息开始吧！</p>
                        </Motion.div>
                    ) : (
                        <>
                            {/* Completed section at TOP (collapsed by default) */}
                            {completedTodos.length > 0 && (
                                <div>
                                    <button
                                        onClick={() => setIsCollapsed(!isCollapsed)}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-secondary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem',
                                            padding: '8px 0'
                                        }}
                                    >
                                        {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                                        已完成 ({completedTodos.length})
                                    </button>

                                    <AnimatePresence>
                                        {!isCollapsed && (
                                            <Motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}
                                            >
                                                {completedTodos.map(todo => (
                                                    <TodoItem
                                                        key={todo.id}
                                                        todo={todo}
                                                        onToggle={() => onToggle(todo.id)}
                                                        onDelete={() => onDelete(todo.id)}
                                                    />
                                                ))}
                                            </Motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}

                            {/* Pending todos below - newest at bottom */}
                            {pendingTodos.map(todo => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onToggle={() => onToggle(todo.id)}
                                    onDelete={() => onDelete(todo.id)}
                                />
                            ))}
                        </>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default HomePage;
