import { motion } from 'framer-motion'
import { Server, Activity, Users, ShieldAlert, Cpu, Terminal, Database } from 'lucide-react'

export default function AdminPortal() {
  const stats = [
    { label: 'Blockchain TPS', value: '45.2 tx/s', icon: <Activity className="w-5 h-5" />, color: 'text-blue-400' },
    { label: 'Active Validators', value: '1,204', icon: <Server className="w-5 h-5" />, color: 'text-purple-400' },
    { label: 'Pending Votes', value: '842', icon: <Database className="w-5 h-5" />, color: 'text-emerald-400' },
    { label: 'System Uptime', value: '99.99%', icon: <Cpu className="w-5 h-5" />, color: 'text-amber-400' },
  ]

  const logs = [
    "[14:22:15] Block #948,102 validated by Validator node_482",
    "[14:21:50] Smart contract signature verified for Voter ID: VOTE-72901",
    "[14:20:12] Synchronization successful with Mumbai Testnet relay",
    "[14:18:44] New biometric hash anchored to Block #948,099",
  ]

  return (
    <div className="max-w-6xl mx-auto w-full py-8 space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-white mb-2">System <span className="text-blue-500">Security</span> Monitor</h1>
          <p className="text-slate-400">Real-time infrastructure health and consensus protocols</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl text-emerald-400 text-sm font-bold">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           SYSTEM OPERATIONAL
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-3xl"
          >
            <div className={`mb-4 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Network Logs Terminal */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass-panel rounded-[2rem] overflow-hidden"
        >
          <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-300">Live Network Logs</span>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-700"></div>
              <div className="w-3 h-3 rounded-full bg-slate-700"></div>
              <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            </div>
          </div>
          <div className="p-6 font-mono text-sm space-y-3">
             {logs.map((log, i) => (
               <div key={i} className="flex gap-4">
                 <span className="text-blue-500/50">admin@blockvote:~$</span>
                 <span className="text-slate-300">{log}</span>
               </div>
             ))}
             <div className="flex gap-4 animate-pulse">
                <span className="text-blue-500/50">admin@blockvote:~$</span>
                <span className="text-white">_</span>
             </div>
          </div>
        </motion.div>

        {/* Alerts Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-8 rounded-[2rem] space-y-6"
        >
          <div className="flex items-center gap-3 text-amber-500">
            <ShieldAlert className="w-6 h-6" />
            <h3 className="font-bold">Security Alerts</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
              <p className="text-xs font-bold text-amber-500 mb-1">WARNING</p>
              <p className="text-sm text-slate-300">Multiple failed sync attempts detected in Region-East API gateway.</p>
            </div>
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl">
              <p className="text-xs font-bold text-red-500 mb-1">CRITICAL</p>
              <p className="text-sm text-slate-300">Validator node_22 offline for more than 50 blocks. Slashing protocol initiated.</p>
            </div>
          </div>
          <button className="w-full py-4 text-sm font-bold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
            Perform System Audit
          </button>
        </motion.div>
      </div>
    </div>
  )
}
