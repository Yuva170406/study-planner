import React from 'react';
import Card from '../components/UI/Card';

const Courses = () => {
    const courses = [
        { id: 1, name: 'Advanced Mathematics', code: 'MATH301', progress: 75, grade: 'A' },
        { id: 2, name: 'Quantum Physics', code: 'PHY202', progress: 45, grade: 'B+' },
        { id: 3, name: 'World History', code: 'HIS105', progress: 90, grade: 'A-' },
        { id: 4, name: 'Computer Science', code: 'CS101', progress: 60, grade: 'A' },
    ];

    return (
        <div style={{ padding: '0 1rem' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '1.5rem'
            }}>
                {courses.map(course => (
                    <Card key={course.id} style={{ position: 'relative', overflow: 'hidden' }}>
                        <div style={{
                            position: 'absolute',
                            top: '-10px',
                            right: '-10px',
                            width: '50px',
                            height: '50px',
                            background: 'linear-gradient(135deg, var(--color-primary), transparent)',
                            borderRadius: '50%',
                            opacity: 0.2
                        }} />

                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{course.name}</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>{course.code}</p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Progress</span>
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{course.progress}%</span>
                        </div>

                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '1rem' }}>
                            <div style={{
                                width: `${course.progress}%`,
                                height: '100%',
                                background: 'var(--color-accent)',
                                borderRadius: '4px',
                                boxShadow: '0 0 10px var(--color-accent-glow)'
                            }} />
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                background: 'rgba(16, 185, 129, 0.2)',
                                color: '#10b981',
                                fontSize: '0.85rem',
                                border: '1px solid rgba(16, 185, 129, 0.3)'
                            }}>
                                Grade: {course.grade}
                            </span>
                        </div>
                    </Card>
                ))}

                {/* Add New Course Card */}
                <button style={{
                    border: '2px dashed var(--glass-border)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '200px',
                    color: 'var(--color-text-muted)',
                    transition: 'all 0.2s',
                    background: 'rgba(255,255,255,0.02)'
                }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                >
                    <span style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>+</span>
                    <span>Add Course</span>
                </button>
            </div>
        </div>
    );
};

export default Courses;
