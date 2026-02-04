import { useState, useMemo } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

const CalendarPage = ({ todos }) => {
    const completedTodos = useMemo(() => todos.filter(t => t.completed), [todos]);

    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    // 按日期分组待办事项（使用 useMemo 缓存计算结果）
    const todosByDate = useMemo(() => {
        return completedTodos.reduce((acc, todo) => {
            let dateStr = todo.completedDate || todo.timestamp?.split(' ')[0];
            // 标准化为 YYYY/MM/DD 格式
            try {
                const d = new Date(dateStr);
                if (!isNaN(d.getTime())) {
                    dateStr = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
                }
            } catch {
                // 解析失败时保留原始值
            }

            if (!acc[dateStr]) acc[dateStr] = [];
            acc[dateStr].push(todo);
            return acc;
        }, {});
    }, [completedTodos]);

    // 默认选中当天的日期
    const today = new Date();
    const formattedToday = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;
    const [selectedDate, setSelectedDate] = useState(formattedToday);

    const formatDateKey = (day) => {
        const d = new Date(year, month, day);
        return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
    };

    const days = [];
    for (let i = 0; i < firstDay; i++) {
        days.push(<div key={`empty-${i}`} style={{ width: '40px', height: '40px' }} />);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = formatDateKey(day);
        const hasTodos = todosByDate[dateKey]?.length > 0;
        const isSelected = selectedDate === dateKey;
        const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();

        days.push(
            <Motion.button
                key={day}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedDate(isSelected ? null : dateKey)}
                style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isSelected ? 'var(--primary-gradient)' : hasTodos ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
                    color: isSelected ? 'white' : isToday ? '#a855f7' : 'var(--text-primary)',
                    fontWeight: isToday ? 'bold' : 'normal',
                    cursor: 'pointer',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {day}
                {hasTodos && !isSelected && (
                    <div style={{
                        position: 'absolute',
                        bottom: '4px',
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: '#a855f7'
                    }} />
                )}
            </Motion.button>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
            <header style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="glass-panel" style={{ padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Calendar size={24} color="#a855f7" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>归档日历</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>查看已完成的待办</p>
                </div>
            </header>

            <main className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '0 24px 24px' }}>
                {/* Calendar Header */}
                <div className="glass-panel" style={{ padding: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <button onClick={prevMonth} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '8px' }}>
                            <ChevronLeft size={20} />
                        </button>
                        <span style={{ fontWeight: 'bold' }}>{year}年 {monthNames[month]}</span>
                        <button onClick={nextMonth} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '8px' }}>
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Weekday Headers */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', marginBottom: '8px' }}>
                        {['日', '一', '二', '三', '四', '五', '六'].map(d => (
                            <div key={d} style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', padding: '8px 0' }}>{d}</div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', justifyItems: 'center' }}>
                        {days}
                    </div>
                </div>

                {/* Selected Date Todos */}
                <AnimatePresence>
                    {selectedDate && todosByDate[selectedDate] && (
                        <Motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="glass-panel"
                            style={{ padding: '16px' }}
                        >
                            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                {selectedDate} 完成的任务
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {todosByDate[selectedDate].map(todo => (
                                    <div
                                        key={todo.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '8px',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.03)'
                                        }}
                                    >
                                        <CheckCircle size={16} color="var(--success)" />
                                        <span style={{ textDecoration: 'line-through', color: 'var(--text-secondary)' }}>{todo.text}</span>
                                    </div>
                                ))}
                            </div>
                        </Motion.div>
                    )}
                </AnimatePresence>

                {completedTodos.length === 0 && (
                    <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>
                        <p>还没有已完成的任务</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default CalendarPage;
