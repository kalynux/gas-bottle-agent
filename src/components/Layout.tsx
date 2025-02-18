import React from 'react';
import { Outlet } from 'react-router-dom';
import WebHeader from './WebHeader';
import BottomNav from './BottomNav';

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <WebHeader className="sticky top-0 z-10" />
            <main className="flex-1 overflow-y-auto pt-1 pb-20">
                <div className="container mx-auto px-0 py-0 max-w-5xl">
                    <Outlet />
                </div>
            </main>
            <BottomNav className="fixed bottom-0 left-0 right-0 z-10" />
        </div>
    );
}
