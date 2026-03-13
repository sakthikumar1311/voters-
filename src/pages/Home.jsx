import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Fingerprint, Activity, Lock, Globe, ArrowRight } from 'lucide-react'

export default function Home() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    }

    const features = [
        { 
            title: "Immutable", 
            desc: "Once cast, votes cannot be altered or deleted. Every entry is cryptographically sealed.", 
            icon: <Lock className="w-7 h-7 text-blue-400" />,
            link: "/login",
            tag: "Secured"
        },
        { 
            title: "Biometric", 
            desc: "Advanced face and fingerprint scanning ensures one person, one vote identity.", 
            icon: <Fingerprint className="w-7 h-7 text-blue-400" />,
            link: "/register",
            tag: "Validated"
        },
        { 
            title: "Transparent", 
            desc: "Real-time verification on the public ledger. Audit the election live with total honesty.", 
            icon: <Globe className="w-7 h-7 text-blue-400" />,
            link: "/results",
            tag: "Live"
        }
    ]

    return (
        <div className="flex-grow flex flex-col items-center justify-center min-h-[80vh] text-center max-w-6xl mx-auto py-12">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-16 w-full"
            >
                {/* Hero Section */}
                <motion.div variants={itemVariants} className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-blue-400 mb-4 border-blue-500/20 bg-blue-500/5">
                        <Activity className="w-4 h-4 animate-pulse" />
                        <span>Mainnet Active - Block #829.4k</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
                        Secure <span className="gradient-text">Blockchain</span> <br className="hidden md:block" /> E-Voting System
                    </h1>
                    <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        The future of democracy is here. Decentralized, biometric-validated, and completely tamper-proof voting for the digital age.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                        <Link to="/register" className="group w-full sm:w-auto px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/40">
                            Get Started Now
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/login" className="w-full sm:w-auto px-10 py-5 rounded-2xl glass-panel text-white font-bold text-lg flex items-center justify-center gap-3 transition-all hover:bg-white/10 hover:scale-105 active:scale-95">
                            <ShieldCheck className="w-5 h-5" />
                            Voter Portal
                        </Link>
                    </div>
                </motion.div>

                {/* Features Grid - Interactive Cards */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 px-4">
                    {features.map((feature, i) => (
                        <Link 
                            key={i} 
                            to={feature.link}
                            className="glass-panel p-8 rounded-[2.5rem] text-left hover:-translate-y-3 transition-all duration-500 group relative overflow-hidden flex flex-col h-full"
                        >
                            {/* Decorative Glow */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all"></div>
                            
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-500">
                                    {feature.icon}
                                </div>
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-500/60 bg-blue-500/5 px-3 py-1 rounded-full border border-blue-500/10">
                                    {feature.tag}
                                </span>
                            </div>
                            
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                                {feature.desc}
                            </p>
                            
                            <div className="flex items-center gap-2 text-blue-400 font-bold group-hover:gap-4 transition-all uppercase text-xs tracking-widest">
                                Explore Feature
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                </motion.div>

                {/* Footer simple */}
                <div className="pt-12 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between gap-4">
                   <p className="text-slate-500 text-sm">© 2026 SecureVote Blockchain Ledger. All rights reserved.</p>
                   <div className="flex gap-6 text-slate-500 text-sm">
                       <a href="#" className="hover:text-blue-400">Security Audit</a>
                       <a href="#" className="hover:text-blue-400">Whitepaper</a>
                       <a href="#" className="hover:text-blue-400">Network Status</a>
                   </div>
                </div>
            </motion.div>
        </div>
    )
}
