// src/components/ProfileSetup.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GasBottle, useUser } from '../contexts/UserContext';

// interface GasBottle {
//     id: string;
//     name: string;
//     brand: string;
//     size: string;
//     createdAt: string;
//     lastUpdated: string;
//     lastPrice?: number;
//     duration?: number;
//     image?: string;
// }

const ProfileSetup: React.FC = () => {
    const { user, setUser } = useUser();
    const [bottles, setBottles] = useState<GasBottle[]>([]);
    const [newBottle, setNewBottle] = useState({ brand: '', size: '' });
    const navigate = useNavigate();

    const handleAddBottle = () => {
        if (newBottle.brand && newBottle.size) {
            const bottle: GasBottle = {
                id: Date.now().toString(),
                name: `Gas ${bottles.length + 1}`,
                brand: newBottle.brand,
                size: newBottle.size,
                createdAt: new Date().toISOString(),
                lastUpdated: new Date().toISOString(),
            };
            setBottles([...bottles, bottle]);
            setNewBottle({ brand: '', size: '' });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            setUser({ ...user, bottles });
            navigate('/my-bottles');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-5">Set Up Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <h3 className="text-xl font-semibold mb-3">Add Your Gas Bottles</h3>
                    {bottles.map((bottle, index) => (
                        <div key={bottle.id} className="mb-2">
                            <p>
                                {bottle.name} - {bottle.brand} ({bottle.size})
                            </p>
                        </div>
                    ))}
                    <div className="flex space-x-2 mb-2">
                        <input
                            type="text"
                            value={newBottle.brand}
                            onChange={(e) => setNewBottle({ ...newBottle, brand: e.target.value })}
                            placeholder="Brand"
                            className="flex-1 px-3 py-2 border rounded"
                        />
                        <input
                            type="text"
                            value={newBottle.size}
                            onChange={(e) => setNewBottle({ ...newBottle, size: e.target.value })}
                            placeholder="Size"
                            className="flex-1 px-3 py-2 border rounded"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleAddBottle}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                    >
                        Add Bottle
                    </button>
                </div>
                <div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Save Profile
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileSetup;
