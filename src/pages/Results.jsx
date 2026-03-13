import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Activity, Trophy, Users } from 'lucide-react'

export default function Results() {
    const [results, setResults] = useState([
        { id: 1, name: "Alex Johnson", party: "Progressive Technologists", votes: 0, percentage: 0 },
        { id: 2, name: "Sarah Williams", party: "Global Future Coalition", votes: 0, percentage: 0 },
        { id: 3, name: "David Chen", party: "Economic Renewal Party", votes: 0, percentage: 0 },
        { id: 4, name: "Elena Rodriguez", party: "People's Choice Alliance", votes: 0, percentage: 0 }
    ])

    // Simulate incoming blockchain votes
    useEffect(() => {
        const finalVotes = [15420, 28530, 9450, 21320]
        const total = finalVotes.reduce((a, b) => a + b, 0)

        // Animate the counts
        let currentStep = 0
        const steps = 20

        const interval = setInterval(() => {
            currentStep++
            if (currentStep <= steps) {
                setResults(prev => prev.map((candidate, i) => {
                    const targetVote = finalVotes[i]
                    const currentVote = Math.floor((targetVote / steps) * currentStep)
                    return {
                        ...candidate,
                        votes: currentVote,
                        percentage: ((currentVote / total) * 100).toFixed(1)
                    }
                }).sort((a, b) => b.votes - a.votes))
            } else {
                clearInterval(interval)
            }
        }, 100)

        return () => clearInterval(interval)
    }, [])

    const winner = results[0]
    const totalVotes = results.reduce((acc, curr) => acc + curr.votes, 0)

    return (
        <div className="flex flex-col min-h-[80vh] py-8 w-full max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-white">
                        Live <span className="text-purple-500">Results</span>
                    </h1>
                    <p className="text-slate-400 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                        Synchronized with mainnet blocks
                    </p>
                </div>

                <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-xl">
                        <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">Total Votes Cast</p>
                        <p className="text-2xl font-bold font-mono text-white">{totalVotes.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {results.map((candidate, index) => (
                    <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`glass-panel p-6 rounded-3xl relative overflow-hidden ${index === 0 ? 'border-purple-500/50 shadow-lg shadow-purple-500/20' : ''
                            }`}
                    >
                        {/* Background Progress Bar */}
                        <motion.div
                            className={`absolute top-0 left-0 h-full opacity-10 z-0 ${index === 0 ? 'bg-purple-500' : 'bg-blue-500'
                                }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${candidate.percentage}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                        />

                        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4 flex-grow">
                                <div className="w-12 h-12 rounded-full font-bold text-xl flex items-center justify-center bg-slate-800 border border-slate-700 text-slate-300">
                                    #{index + 1}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                        {candidate.name}
                                        {index === 0 && (
                                            <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                                <Trophy className="w-3 h-3" /> Leading
                                            </span>
                                        )}
                                    </h3>
                                    <p className="text-slate-400 text-sm">{candidate.party}</p>
                                </div>
                            </div>

                            <div className="w-full md:w-1/3 text-right">
                                <div className="flex items-end justify-between md:justify-end gap-4 mb-2">
                                    <span className="text-3xl font-bold text-white font-mono">{candidate.percentage}%</span>
                                    <span className="text-slate-400 font-mono mb-1">{candidate.votes.toLocaleString()} votes</span>
                                </div>
                                {/* Visual Progress Line */}
                                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full rounded-full ${index === 0 ? 'bg-purple-500' : 'bg-blue-500'}`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${candidate.percentage}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
