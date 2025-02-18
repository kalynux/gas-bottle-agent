// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
// contexts
import { UserProvider } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AccountPage from "./pages/AccountPage";
import Dashboard from "./pages/Dashboard";
import HistoryPage from "./pages/HistoryPage";
import OrderPage from "./pages/OrderPage";
import { GlobalProvider } from "./contexts/GlobalContext";

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <UserProvider>
                <GlobalProvider>
                    <Router>
                        <div className="bg-black mx-auto">
                            <Routes>
                                <Route path="/" element={<Layout />}>
                                    <Route index element={<Dashboard />} />
                                    <Route path="/home" element={<Dashboard />} />
                                    <Route path="/orders" element={<OrderPage />} />
                                    <Route path="/history" element={<HistoryPage />} />
                                    <Route path="/account" element={<AccountPage />} />
                                </Route>
                            </Routes>
                        </div>
                    </Router>
                </GlobalProvider>
            </UserProvider>
        </ThemeProvider>
    );
};

export default App;
