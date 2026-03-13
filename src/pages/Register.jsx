import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScanFace, UserPlus, FileText, Fingerprint, Upload } from 'lucide-react'

export default function Register() {
    const [scanStatus, setScanStatus] = useState('idle')
    const navigate = useNavigate()

    const handleScan = (e) => {
        e.preventDefault()
        setScanStatus('scanning')
        setTimeout(() => {
            setScanStatus('success')
        }, 2500)
    }

    const handleRegister = (e) => {
        e.preventDefault()
        if (scanStatus !== 'success') {
            alert("Please upload your biometric/face scan to continue.")
            return
        }
        navigate('/login')
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] w-full max-w-xl mx-auto py-12 relative z-10">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass-panel w-full p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />

                <div className="text-center mb-8">
                    <div className="bg-blue-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/30 shadow-lg shadow-blue-500/20">
                        <UserPlus className="w-8 h-8 text-blue-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Voter Registration</h2>
                    <p className="text-slate-400">Join the secure blockchain voting network</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Full Legal Name</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full px-5 py-4 pl-12 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                />
                                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Voter ID</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        placeholder="VOTE-XXXXX"
                                        className="w-full px-5 py-4 pl-12 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                                    />
                                    <ShieldCheckIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Aadhaar Number</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        placeholder="XXXX-XXXX-XXXX"
                                        className="w-full px-5 py-4 pl-12 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                                    />
                                    <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="button"
                            onClick={handleScan}
                            className={`w-full py-6 px-6 rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all duration-500 ${scanStatus === 'success'
                                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 cursor-default shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]'
                                    : scanStatus === 'scanning'
                                        ? 'border-blue-500 bg-blue-600/20 text-blue-400 animate-pulse cursor-wait'
                                        : 'border-slate-600 hover:border-blue-500/50 hover:bg-slate-800/50 text-slate-400 hover:text-white'
                                }`}
                        >
                            {scanStatus === 'success' ? (
                                <>
                                    <div className="bg-emerald-500/20 p-3 rounded-full">
                                        <CheckCircleIcon className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <span className="font-semibold mt-1">Biometric Hash Generated</span>
                                    <span className="text-xs text-emerald-500/70 font-mono">0x7F...9A2C</span>
                                </>
                            ) : scanStatus === 'scanning' ? (
                                <>
                                    <div className="bg-blue-500/20 p-3 rounded-full relative">
                                        <ScanFace className="w-8 h-8 text-blue-400" />
                                        <div className="absolute inset-0 border-t-2 border-blue-400 rounded-full animate-spin"></div>
                                    </div>
                                    <span className="font-medium">Uploading & Validating...</span>
                                </>
                            ) : (
                                <>
                                    <div className="bg-slate-800 p-3 rounded-full group-hover:bg-slate-700 transition">
                                        <Upload className="w-8 h-8" />
                                    </div>
                                    <div className="text-center">
                                        <span className="font-medium text-white block mb-1">Upload Biometric / Face Scan</span>
                                        <span className="text-xs text-slate-500">Supported formats: JPG, PNG, encrypted-blob</span>
                                    </div>
                                </>
                            )}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 px-6 mt-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-500/30"
                    >
                        Create Secure Voter Identity
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-slate-400 pb-2">
                    Already registered? <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium ml-1 transition-colors">Login here</Link>
                </div>
            </motion.div>
        </div>
    )
}

function ShieldCheckIcon(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    )
}

function CheckCircleIcon(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    )
}
