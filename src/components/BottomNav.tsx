import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Store, GalleryVerticalEnd, UserCircle, Ellipsis, History } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { AuthModal } from './AuthModal';
import { Button } from './ui/button';

interface BottomNavProps {
    className?: string;
}

export default function BottomNav({ className = '' }: BottomNavProps) {
    const location = useLocation();
    const { user } = useUser();
    console.log(user);
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { label: 'Home', icon: Home, href: '/home' },
        { label: 'Orders', icon: GalleryVerticalEnd, href: '/orders' },
        { label: 'History', icon: History, href: '/history' },
        { label: 'Account', icon: UserCircle, href: '/account' },
    ];

    return (
        <nav className={cn('h-16 bg-background border-t border-border', className)}>
            <div className="grid h-full max-w-lg grid-cols-4 mx-auto">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.href;
                    if (!user && item.href !== '/home' && item.href !== '/stores') {
                        return (
                            <AuthModal key={item.href}>
                                <div
                                    className={cn(
                                        'inline-flex flex-col items-center justify-center px-5 group cursor-pointer',
                                        location.pathname === item.href && 'text-primary'
                                    )}
                                >
                                    <item.icon
                                        className={cn(
                                            'w-6 h-6 mb-1 transition-colors',
                                            location.pathname === item.href
                                                ? 'text-primary'
                                                : 'text-muted-foreground group-hover:text-primary'
                                        )}
                                    />
                                    <span
                                        className={cn(
                                            'text-xs transition-colors text-nowrap',
                                            location.pathname === item.href
                                                ? 'text-primary'
                                                : 'text-muted-foreground group-hover:text-primary'
                                        )}
                                    >
                                        {item.label}
                                    </span>
                                </div>
                            </AuthModal>
                        );
                    }
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                'inline-flex flex-col items-center justify-center px-5 group',
                                isActive && 'text-primary'
                            )}
                        >
                            <item.icon
                                className={cn(
                                    'w-6 h-6 mb-1 transition-colors',
                                    isActive
                                        ? 'text-primary'
                                        : 'text-muted-foreground group-hover:text-primary'
                                )}
                            />
                            <span
                                className={cn(
                                    'text-xs transition-colors text-nowrap',
                                    isActive
                                        ? 'text-primary'
                                        : 'text-muted-foreground group-hover:text-primary'
                                )}
                            >
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
                {/* <Sheet open={isOpen} onOpenChange={setIsOpen}>
                         <SheetTrigger asChild>
                             <button
                                 className={cn(
                                     'flex flex-col items-center justify-center space-y-1 w-full bg-background',
                                     isOpen ? 'text-primary' : 'text-muted-foreground'
                                 )}
                                 aria-label="More options"
                             >
                                 <Ellipsis className="h-6 w-6" />
                                 <span className="text-xs">More</span>
                             </button>
                         </SheetTrigger>
                         <SheetContent side="bottom" className="h-auto p-6" hideClose={true}>
                             <div className="md:grid md:grid-cols-2 md:gap-4 flex flex-col space-y-4 md:space-y-0">
                                 <AuthModal>
                                     <div
                                         className="flex items-center space-x-3 p-4 rounded-lg hover:bg-accent md:flex-col md:items-center md:space-x-0 md:space-y-2"
                                         onClick={() => setIsOpen(false)}
                                     >
                                         <UserCircle className="h-6 w-6 md:h-8 md:w-8" />
                                         <span className="text-sm font-medium">Sign up / Login</span>
                                     </div>
                                 </AuthModal>

                                 <Link
                                     to="/register"
                                     className="flex items-center space-x-3 p-4 rounded-lg hover:bg-accent md:flex-col md:items-center md:space-x-0 md:space-y-2"
                                     onClick={() => setIsOpen(false)}
                                 >
                                     <UserCircle className="h-6 w-6 md:h-8 md:w-8" />
                                     <span className="text-sm font-medium">About Us</span>
                                 </Link>
                             </div>
                         </SheetContent>
                     </Sheet> */}
            </div>
        </nav>
    );
}
