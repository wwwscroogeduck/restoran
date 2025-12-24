import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: number;
  color?: 'blue' | 'amber' | 'green' | 'purple';
  accentColor?: string;
}

export default function StatCard({ 
  title, 
  value, 
  icon, 
  trend, 
  color = 'blue',
  accentColor = 'gold'
}: StatCardProps) {
  const colorClasses = {
    blue: {
      bg: 'bg-gradient-to-br from-blue-500/20 to-blue-600/10',
      iconBg: 'bg-gradient-to-br from-blue-500/30 to-blue-600/20',
      icon: 'text-blue-400',
      trend: 'text-blue-400',
      glow: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]'
    },
    amber: {
      bg: 'bg-gradient-to-br from-amber-500/20 to-amber-600/10',
      iconBg: 'bg-gradient-to-br from-amber-500/30 to-amber-600/20',
      icon: 'text-amber-400',
      trend: 'text-amber-400',
      glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]'
    },
    green: {
      bg: 'bg-gradient-to-br from-green-500/20 to-green-600/10',
      iconBg: 'bg-gradient-to-br from-green-500/30 to-green-600/20',
      icon: 'text-green-400',
      trend: 'text-green-400',
      glow: 'shadow-[0_0_20px_rgba(34,197,94,0.2)]'
    },
    purple: {
      bg: 'bg-gradient-to-br from-purple-500/20 to-purple-600/10',
      iconBg: 'bg-gradient-to-br from-purple-500/30 to-purple-600/20',
      icon: 'text-purple-400',
      trend: 'text-purple-400',
      glow: 'shadow-[0_0_20px_rgba(168,85,247,0.2)]'
    }
  };

  const config = colorClasses[color];

  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-gradient-to-br from-[#151a1c] via-[#161b22] to-[#151a1c] rounded-2xl shadow-2xl border border-[#a9824e]/20 p-6 hover:border-[#a9824e]/40 transition-all relative group overflow-hidden"
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 ${config.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            className={`p-3.5 rounded-xl ${config.iconBg} ${config.glow} relative overflow-hidden`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className={`${config.icon} relative z-10`}>
              {icon}
            </div>
          </motion.div>
          {trend !== undefined && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20"
            >
              <motion.span
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-green-400 text-xs font-bold"
              >
                ↗
              </motion.span>
              <span className={`text-sm font-bold ${config.trend}`}>
                +{trend}%
              </span>
            </motion.div>
          )}
        </div>
        <div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white mb-2"
          >
            {value}
          </motion.p>
          <p className="text-sm text-white/50 font-medium">{title}</p>
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#a9824e]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </motion.div>
  );
}
