import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import CandidateCard from '../components/CandidateCard'

export default function Voting() {
    const [hasVoted, setHasVoted] = useState(false)
    const [selectedCandidate, setSelectedCandidate] = useState(null)
    const [showConfirm, setShowConfirm] = useState(false)
    const [txHash, setTxHash] = useState('')

    const candidates = [
        {
            id: 1,
            name: "Alex Johnson",
            party: "Progressive Technologists",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
        },
        {
            id: 2,
            name: "Sarah Williams",
            party: "Global Future Coalition",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
        },
        {
            id: 3,
            name: "David Chen",
            party: "Economic Renewal Party",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
        },
        {
            id: 4,
            name: "Elena Rodriguez",
            party: "People's Choice Alliance",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
        }
    ]

    const handleVoteClick = (id, name) => {
        setSelectedCandidate({ id, name })
        setShowConfirm(true)
    }

    const confirmVote = () => {
        setShowConfirm(false)
        setTxHash('0x8f2a' + Math.random().toString(36).substring(2, 6) + 'b4c1')
        setHasVoted(true)
    }

    return (
        <div className="flex flex-col min-h-[80vh] py-8 w-full max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
                    Active <span className="text-blue-500">Election</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Please review the candidates below. You may securely cast your vote for one candidate. This action is immutable.
                </p>
            </div>

            <AnimatePresence mode="wait">
                {hasVoted ? (
                    <motion.div
                        key="voted"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-20 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl max-w-2xl mx-auto w-full text-center"
                    >
                        <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(16,185,129,0.5)]">
                            <CheckCircle2 className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Vote Successfully Cast!</h2>
                        <p className="text-slate-300 mb-6 max-w-md">
                            Your vote for <span className="font-semibold text-white">{selectedCandidate?.name}</span> has been securely recorded on the blockchain network.
                        </p>
                        <div className="font-mono text-sm bg-slate-900/80 px-4 py-2 rounded-xl text-emerald-400 border border-emerald-500/30 mb-8">
                            Tx Hash: {txHash}
                        </div>
                        <Link
                            to="/results"
                            className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30 flex items-center gap-2"
                        >
                            View Live Results
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </Link>
                    </motion.div>
                ) : (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {candidates.map((candidate) => (
                            <CandidateCard
                                key={candidate.id}
                                {...candidate}
                                onVote={handleVoteClick}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {showConfirm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                            onClick={() => setShowConfirm(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-panel relative z-10 w-full max-w-md p-8 rounded-3xl text-center shadow-2xl"
                        >
                            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <AlertCircle className="w-8 h-8 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Confirm Your Vote</h3>
                            <p className="text-slate-300 mb-8">
                                Are you sure you want to vote for <span className="font-bold text-white">{selectedCandidate?.name}</span>? This action cannot be undone.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="flex-1 py-3 px-6 rounded-xl border border-slate-600 hover:bg-slate-800 text-white font-medium transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmVote}
                                    className="flex-1 py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-500/30 transition-all"
                                >
                                    Confirm Vote
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}
