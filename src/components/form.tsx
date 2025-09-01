import { useState, useEffect } from 'react';

function FormWithStorage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        gender: '',
        country: '',
        agree: false,
    });

    useEffect(() => {
        const saved = localStorage.getItem('myForm');
        if (saved) {
            setFormData(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('myForm', JSON.stringify(formData));
    }, [formData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked =
            (e.target as HTMLInputElement).type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('✅ Form submitted and saved to storage!');
    };

    return (
        <>
            {/* Responsive styles */}
            <style>
                {`
          @media (max-width: 600px) {
            .form-container {
              padding: 15px !important;
            }
            .form-container h2 {
              font-size: 1.2rem !important;
            }
            .form-container input,
            .form-container select,
            .form-container button {
              font-size: 0.9rem !important;
              padding: 8px 10px !important;
            }
          }
        `}
            </style>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '100vh',
                    background: '#f3f4f6',
                }}
            >
                <div
                    className="form-container"
                    style={{
                        maxWidth: '500px',
                        width: '100%',
                        padding: '20px',
                        background: '#fff',
                        border: '1px solid #eee',
                        borderRadius: '12px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                        fontFamily: 'Arial, sans-serif',
                    }}
                >
                    <h2
                        style={{
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            color: '#333',
                            marginBottom: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        📋 Form With Storage
                    </h2>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {/* Name */}
                        <div>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    color: '#555',
                                    marginBottom: '4px',
                                }}
                            >
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid #ccc',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    color: '#555',
                                    marginBottom: '4px',
                                }}
                            >
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid #ccc',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            />
                        </div>

                        {/* Age */}
                        <div>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    color: '#555',
                                    marginBottom: '4px',
                                }}
                            >
                                Age
                            </label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid #ccc',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            />
                        </div>

                        {/* Gender */}
                        <div>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    color: '#555',
                                    marginBottom: '4px',
                                }}
                            >
                                Gender
                            </label>
                            <div
                                style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    flexWrap: 'wrap',
                                }}
                            >
                                <label style={{ fontSize: '0.9rem', color: '#444' }}>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Male"
                                        checked={formData.gender === 'Male'}
                                        onChange={handleChange}
                                    />{' '}
                                    Male
                                </label>
                                <label style={{ fontSize: '0.9rem', color: '#444' }}>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Female"
                                        checked={formData.gender === 'Female'}
                                        onChange={handleChange}
                                    />{' '}
                                    Female
                                </label>
                            </div>
                        </div>

                        {/* Country */}
                        <div>
                            <label
                                style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    color: '#555',
                                    marginBottom: '4px',
                                }}
                            >
                                Country
                            </label>
                            <select
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px',
                                    border: '1px solid #ccc',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            >
                                <option value="">--Select--</option>
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                            </select>
                        </div>

                        {/* Checkbox */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
                            <span style={{ fontSize: '0.9rem', color: '#444' }}>I agree to the terms</span>
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                padding: '10px',
                                background: '#4f46e5',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontWeight: 500,
                                cursor: 'pointer',
                                transition: '0.2s',
                            }}
                            onMouseOver={(e) => ((e.target as HTMLButtonElement).style.background = '#4338ca')}
                            onMouseOut={(e) => ((e.target as HTMLButtonElement).style.background = '#4f46e5')}
                        >
                            Submit
                        </button>
                    </form>

                    <pre
                        style={{
                            background: '#f8f9fa',
                            padding: '12px',
                            borderRadius: '8px',
                            fontSize: '0.85rem',
                            marginTop: '1.5rem',
                            overflowX: 'auto',
                            border: '1px solid #eee',
                            color: '#333',
                        }}
                    >
                        {JSON.stringify(formData, null, 2)}
                    </pre>
                </div>
            </div>
        </>
    );
}

export default FormWithStorage;
