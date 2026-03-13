import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { User, Shield, CheckCircle, Clock, ArrowRight, Wallet, History } from 'lucide-react'

export default function Dashboard() {
  const activities = [
    { type: 'Login', time: '2 mins ago', status: 'Success', icon: <Clock className="w-4 h-4" /> },
    { type: 'Biometric Scan', time: '5 mins ago', status: 'Verified', icon: <Shield className="w-4 h-4" /> },
    { type: 'Registration', time: '1 hour ago', status: 'Confirmed', icon: <CheckCircle className="w-4 h-4" /> },
  ]

  return (
    <div className="max-w-6xl mx-auto w-full py-8 space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Info Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/3 space-y-6"
        >
          <div className="glass-panel p-8 rounded-[2rem] text-center">
            <div className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-500/30">
              <User className="w-12 h-12 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Voter #0492</h2>
            <p className="text-slate-400 text-sm mb-6">Verified Blockchain Identity</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-xs text-slate-500 font-medium">STATUS</span>
                <span className="text-xs text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded-lg">ACTIVE</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-xs text-slate-500 font-medium">VOTED</span>
                <span className="text-xs text-blue-400 font-bold bg-blue-400/10 px-2 py-1 rounded-lg">NOT YET</span>
              </div>
            </div>
          </div>

          <Link to="/voting" className="block w-full text-center py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xl shadow-blue-500/20">
            Go to Voting Area
          </Link>
        </motion.div>

        {/* Main Content Areas */}
        <div className="flex-grow w-full space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-3xl border-l-4 border-l-blue-500"
            >
              <div className="flex items-center gap-4 mb-4 text-blue-400">
                <Wallet className="w-6 h-6" />
                <h3 className="font-bold">Digital ID Hash</h3>
              </div>
              <p className="text-slate-300 font-mono text-sm break-all">0x71C941233611313E4D68Bf3A96C274449</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-6 rounded-3xl border-l-4 border-l-purple-500"
            >
              <div className="flex items-center gap-4 mb-4 text-purple-400">
                <History className="w-6 h-6" />
                <h3 className="font-bold">Network Reputation</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-grow bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[92%] bg-purple-500"></div>
                </div>
                <span className="text-white text-sm font-bold">92%</span>
              </div>
            </motion.div>
          </div>

          {/* Activity Logs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-8 rounded-[2rem]"
          >
            <h3 className="text-xl font-bold text-white mb-6">Security Logs</h3>
            <div className="space-y-4">
              {activities.map((act, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/10 group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-all">
                      {act.icon}
                    </div>
                    <div>
                      <p className="text-white font-medium">{act.type}</p>
                      <p className="text-xs text-slate-500">{act.time}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400">{act.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
