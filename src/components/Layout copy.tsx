import WebHeader from './WebHeader';
import BottomNav from './BottomNav';
import { Outlet } from 'react-router-dom';
// import { Link } from 'react-router-dom';
// import { DotsVerticalIcon, XIcon, SunIcon, MoonIcon } from '@heroicons/react/solid';
// import { useTheme } from '../contexts/ThemeContext';
// import { Button } from '@/components/ui/button';

export default function Layout() {
    return (
        // <div className="min-h-screen flex flex-col bg-background text-foreground">
        //     <WebHeader />

        //     <main className="flex-grow p-4">
        //         <Outlet />
        //     </main>

        //     <BottomNav />
        // </div>
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <WebHeader />
            <main className="flex-grow overflow-y-auto">
                <div className="container mx-auto px-4 py-6 max-w-4xl">
                    <Outlet />
                </div>
            </main>
            <BottomNav />
        </div>
    );
}

// const [isMenuOpen, setIsMenuOpen] = useState(false);
// const { theme, toggleTheme } = useTheme();

// const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
// };

{
    /* <div className="fixed bottom-4 left-4 z-50">
    
                <Button
                    onClick={toggleMenu}
                    variant="outline"
                    size="icon"
                    className="rounded-full shadow-lg"
                >
                    {isMenuOpen ? (
                        <XIcon className="h-6 w-6" />
                    ) : (
                        <DotsVerticalIcon className="h-6 w-6" />
                    )}
                </Button>

                {isMenuOpen && (
                    <nav className="absolute bottom-full left-0 mb-2 bg-background rounded-lg shadow-lg p-2 min-w-[200px] animate-fade-in-up">
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded"
                                    onClick={toggleMenu}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/my-bottles"
                                    className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded"
                                    onClick={toggleMenu}
                                >
                                    My Bottles
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/profile"
                                    className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded"
                                    onClick={toggleMenu}
                                >
                                    Profile
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/signin"
                                    className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded"
                                    onClick={toggleMenu}
                                >
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/register"
                                    className="block px-4 py-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded"
                                    onClick={toggleMenu}
                                >
                                    Register
                                </Link>
                            </li>
                            <li>
                                <Button
                                    onClick={() => {
                                        toggleTheme();
                                        toggleMenu();
                                    }}
                                    variant={theme === 'light' ? 'secondary' : 'outline'}
                                    className="w-full justify-start"
                                >
                                    {theme === 'light' ? (
                                        <>
                                            <MoonIcon className="h-5 w-5 mr-2" />
                                            Dark Mode
                                        </>
                                    ) : (
                                        <>
                                            <SunIcon className="h-5 w-5 mr-2" />
                                            Light Mode
                                        </>
                                    )}
                                </Button>
                            </li>
                        </ul>
                    </nav>
                )}
            </div> */
}
