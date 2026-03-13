import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Fingerprint, ScanFace, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Login() {
    const [biometricStatus, setBiometricStatus] = useState('idle') // idle, scanning, success
    const navigate = useNavigate()

    const handleBiometricScan = (e) => {
        e.preventDefault()
        setBiometricStatus('scanning')
        setTimeout(() => {
            setBiometricStatus('success')
        }, 2000)
    }

    const handleLogin = (e) => {
        e.preventDefault()
        if (biometricStatus !== 'success') {
            alert("Please complete biometric verification first.")
            return
        }
        navigate('/dashboard')
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] w-full max-w-md mx-auto relative z-10">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass-panel w-full p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                    <p className="text-slate-400">Secure access to your voting portal</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Voter ID Number</label>
                            <input
                                type="text"
                                required
                                placeholder="Enter your Voter ID"
                                className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Aadhaar / National ID</label>
                            <input
                                type="text"
                                required
                                placeholder="XXXX-XXXX-XXXX"
                                className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="button"
                            onClick={handleBiometricScan}
                            className={`w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold transition-all duration-300 ${biometricStatus === 'success'
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 cursor-default'
                                    : biometricStatus === 'scanning'
                                        ? 'bg-blue-600/50 text-white cursor-wait'
                                        : 'glass-panel hover:bg-white/10 text-white border-dashed border-2'
                                }`}
                        >
                            {biometricStatus === 'success' ? (
                                <><CheckCircle2 className="w-5 h-5" /> Verified Successfully</>
                            ) : biometricStatus === 'scanning' ? (
                                <><ScanFace className="w-5 h-5 animate-pulse" /> Scanning Biometrics...</>
                            ) : (
                                <><Fingerprint className="w-5 h-5" /> Verify Biometrics</>
                            )}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-500/20 disabled:opacity-50"
                    >
                        Authenticate & Login <ArrowRight className="w-5 h-5" />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-slate-400">
                    Don't have an account? <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium ml-1 transition-colors">Register here</Link>
                </div>
            </motion.div>
        </div>
    )
}
