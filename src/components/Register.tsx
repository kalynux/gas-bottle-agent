import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Register: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        addressDescription: '',
        phone1: '',
        otherPhones: [''],
    });
    const { setUser } = useUser();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleOtherPhoneChange = (index: number, value: string) => {
        const newOtherPhones = [...formData.otherPhones];
        newOtherPhones[index] = value;
        setFormData((prev) => ({ ...prev, otherPhones: newOtherPhones }));
    };

    const addPhoneNumber = () => {
        setFormData((prev) => ({ ...prev, otherPhones: [...prev.otherPhones, ''] }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to your backend
        // For this example, we'll just set the user in the context
        setUser({
            id: Date.now().toString(),
            ...formData,
            otherPhones: formData.otherPhones.filter((phone) => phone !== ''),
            bottles: [],
        });
        navigate('/profile');
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-5">Register</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block mb-1">
                        Name (required)
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <label htmlFor="address" className="block mb-1">
                        Address (required)
                    </label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <label htmlFor="addressDescription" className="block mb-1">
                        Address Description (required)
                    </label>
                    <textarea
                        id="addressDescription"
                        name="addressDescription"
                        value={formData.addressDescription}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <label htmlFor="phone1" className="block mb-1">
                        Primary Phone Number (required)
                    </label>
                    <input
                        type="tel"
                        id="phone1"
                        name="phone1"
                        value={formData.phone1}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                {formData.otherPhones.map((phone, index) => (
                    <div key={index}>
                        <label htmlFor={`otherPhone${index}`} className="block mb-1">
                            Other Phone Number
                        </label>
                        <input
                            type="tel"
                            id={`otherPhone${index}`}
                            value={phone}
                            onChange={(e) => handleOtherPhoneChange(index, e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                ))}
                <button
                    type="button"
                    onClick={addPhoneNumber}
                    className="text-blue-600 hover:text-blue-800"
                >
                    Add another phone number
                </button>
                <div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Register
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Register;
