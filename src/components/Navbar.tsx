import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Zap, Menu, X, Settings as SettingsIcon } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
    const { userId, signIn, signOut, balance } = useAuth();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path: string) => location.pathname === path;

    const NavItems = () => (
        <>
            <Link to="/polls">
                <Button variant={isActive('/polls') ? "default" : "ghost"} className="w-full justify-start md:w-auto">
                    Browse
                </Button>
            </Link>
            <Link to="/create">
                <Button variant={isActive('/create') ? "default" : "ghost"} className="w-full justify-start md:w-auto">
                    Create
                </Button>
            </Link>
            <Link to="/settings">
                <Button variant={isActive('/settings') ? "default" : "ghost"} size="icon" className="w-full justify-start md:w-auto md:justify-center">
                    <SettingsIcon className="w-5 h-5" />
                    <span className="md:hidden ml-2">Settings</span>
                </Button>
            </Link>
        </>
    );

    return (
        <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl hidden sm:block">BlitzPoll</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-4">
                    <NavItems />
                    {userId ? (
                        <div className="flex items-center gap-2">
                            {balance && (
                                <div className="px-3 py-1.5 rounded-full bg-neon-purple/20 border border-neon-purple/50 text-neon-purple text-sm font-mono font-bold">
                                    {parseFloat(balance).toFixed(2)} MON
                                </div>
                            )}
                            <Button variant="outline" onClick={() => signOut()}>
                                {userId.slice(0, 6)}...{userId.slice(-4)}
                            </Button>
                        </div>
                    ) : (
                        <Button variant="gradient" onClick={() => signIn()}>
                            Connect Wallet
                        </Button>
                    )}
                </div>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <div className="flex flex-col gap-4 mt-8">
                                <NavItems />
                                <div className="h-px bg-border/50 my-2" />
                                {userId ? (
                                    <Button variant="outline" onClick={() => { signOut(); setIsOpen(false); }}>
                                        Disconnect ({userId.slice(0, 4)}...)
                                    </Button>
                                ) : (
                                    <Button variant="gradient" onClick={() => { signIn(); setIsOpen(false); }}>
                                        Connect Wallet
                                    </Button>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
