import React from 'react';
import { Link } from 'react-router-dom';
import { UserCircleIcon } from '@heroicons/react/outline';
import { useUser } from '@/contexts/UserContext';
import { Button } from '@/components/ui/button';
import appInfo from '@/config/appInfo';
import { AuthModal } from './AuthModal';
import {              
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,    
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { ChevronDown, Info, MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface WebHeaderProps {
    className?: string;
}

export default function WebHeader({ className = '' }: WebHeaderProps) {
    const { user } = useUser();
    const { theme, toggleTheme } = useTheme();

    const handleItemClicked = (item: String) => {
        return item;
    };

    return (
        <header
            className={`bg-background border-b border-border transition-colors duration-200 ${className}`}
        >
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-foreground">{appInfo.name}</span>
                </Link>

                <nav className="flex">
                    <Button
                        onClick={toggleTheme}
                        variant={theme === 'light' ? 'secondary' : 'outline'}
                        className="w-fit justify-start mr-2"
                    > 
                        {theme === 'light' ? (
                            <MoonIcon className="h-5 w-5" />
                        ) : (
                            <SunIcon className="h-5 w-5" />
                        )}
                    </Button>
                    {user ? (
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-nowrap text-muted-foreground hidden sm:inline">
                                Welcome, {user.name}
                            </span> 
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="h-8 w-8 p-0">
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleItemClicked('about')}>
                                        <Info className="mr-2 h-4 w-4" />
                                        <span>About Us</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleItemClicked('terms')}>
                                        {/* <Trash2 className="mr-2 h-4 w-4" /> */}
                                        <span>Terms and Conditions</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : (
                        <AuthModal>
                            <Button variant="secondary" className="flex items-center space-x-1">
                                <UserCircleIcon className="h-5 w-5" />
                                <span>Connect</span>
                            </Button>
                        </AuthModal>
                    )}
                </nav>
            </div>
        </header>
    );
}
