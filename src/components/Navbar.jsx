import { Link, useLocation } from 'react-router-dom'
import { Vote, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Voting Area', path: '/voting' },
        { name: 'Results', path: '/results' },
        { name: 'Admin', path: '/admin' },
    ]

    const isActive = (path) => location.pathname === path

    return (
        <nav className="glass-panel sticky top-4 z-50 mx-4 mt-4 rounded-2xl px-6 py-4">
            <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 text-white hover:text-blue-400 transition-colors">
                    <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/30">
                        <Vote className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">BlockVote</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors relative ${isActive(link.path) ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <motion.div layoutId="underline" className="absolute left-0 right-0 h-0.5 bg-blue-500 bottom-[-4px] rounded-full" />
                                )}
                            </Link>
                        ))}
                    </div>
                    <div className="flex gap-4 border-l border-white/10 pl-8">
                        <Link to="/login" className="px-5 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-xl transition-all">
                            Login
                        </Link>
                        <Link to="/register" className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/30 rounded-xl transition-all">
                            Register
                        </Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-slate-300 p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-4 overflow-hidden"
                    >
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={`py-2 px-4 rounded-lg flex items-center ${isActive(link.path) ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-3 pt-2 px-2">
                            <Link to="/login" onClick={() => setIsOpen(false)} className="text-center px-5 py-3 text-sm font-medium text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10">
                                Login
                            </Link>
                            <Link to="/register" onClick={() => setIsOpen(false)} className="text-center px-5 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-xl">
                                Register
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
