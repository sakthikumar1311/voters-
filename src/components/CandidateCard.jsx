import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function CandidateCard({ id, name, party, image, onVote }) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass-panel p-6 rounded-3xl flex flex-col items-center gap-5 relative overflow-hidden group"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-700/50 relative z-10 shadow-2xl group-hover:border-blue-500/50 transition-colors duration-300">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>

            <div className="text-center z-10 relative space-y-1 w-full flex-grow">
                <h3 className="text-xl font-bold text-white tracking-wide">{name}</h3>
                <p className="text-sm text-blue-400 font-medium">{party}</p>
            </div>

            <button
                onClick={() => onVote(id, name)}
                className="mt-2 w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white/5 hover:bg-blue-600 border border-white/10 hover:border-transparent text-white font-semibold transition-all duration-300 z-10 hover:shadow-lg hover:shadow-blue-500/30"
            >
                <CheckCircle2 className="w-5 h-5" />
                Vote Now
            </button>
        </motion.div>
    )
}
