import React from 'react';
import { Permits } from '../data/megaMockData';
import { Clock, MapPin, Shield, AlertTriangle, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const HSE: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary">HSE & Permits</h1>
        <button className="bg-neon-red text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2 font-bold shadow-lg shadow-red-900/50">
            <AlertTriangle size={18} /> REPORT INCIDENT
        </button>
      </div>

      {/* Permits Section */}
      <div>
        <h2 className="text-lg font-semibold text-secondary mb-4 flex items-center gap-2">
            <FileText size={18} /> Active Permits to Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Permits.map((permit, idx) => (
                <motion.div 
                    key={permit.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-surface border border-border rounded-xl p-5 hover:border-tertiary transition-colors group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Shield size={64} />
                    </div>
                    
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-mono text-tertiary border border-border rounded px-1.5 py-0.5">{permit.id}</span>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${permit.risk === 'High' ? 'bg-neon-red/20 text-neon-red' : 'bg-neon-orange/20 text-neon-orange'}`}>
                            {permit.risk} Risk
                        </span>
                    </div>

                    <h3 className="text-primary font-bold text-lg mb-1">{permit.type}</h3>
                    
                    <div className="space-y-2 mt-4">
                        <div className="flex items-center gap-2 text-sm text-tertiary">
                            <MapPin size={14} className="text-neon-blue" />
                            {permit.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-tertiary">
                            <Clock size={14} className="text-neon-orange" />
                            <span>Expires in <span className="text-primary font-mono">04:12:00</span></span>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                        <span className="text-xs text-tertiary">Holder: {permit.holder}</span>
                        <button className="text-xs text-neon-blue hover:underline">View Details</button>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>

      {/* Incident Reporting Teaser */}
      <div className="bg-gradient-to-r from-red-900/20 to-surface border border-red-900/50 rounded-xl p-8 flex items-center justify-between">
        <div className="max-w-xl">
            <h3 className="text-xl font-bold text-primary mb-2">Safety First</h3>
            <p className="text-tertiary text-sm">
                Geoplex has gone <span className="text-neon-green font-bold text-lg">452</span> days without a Lost Time Injury (LTI).
                Report any near misses immediately to maintain our safety record.
            </p>
        </div>
        <div className="hidden md:block">
             <div className="text-4xl font-black text-secondary/30 select-none">ZERO HARM</div>
        </div>
      </div>
    </div>
  );
};

export default HSE;