import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const SignIn: React.FC = () => {
    const [phone, setPhone] = useState('');
    const { setUser } = useUser();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically verify the phone number with your backend
        // For this example, we'll just set a mock user
        setUser({
            id: '1',
            name: 'John Doe',
            address: '123 Main St',
            addressDescription: 'Blue house with white fence',
            phone1: phone,
            otherPhones: [],
            bottles: [],
        });
        navigate('/my-bottles');
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-5">Sign In</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="phone" className="block mb-1">
                        Primary Phone Number
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Sign In
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SignIn;
