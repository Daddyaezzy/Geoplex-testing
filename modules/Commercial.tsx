import React from 'react';
import { Opportunities } from '../data/megaMockData';
import { Opportunity } from '../types';
import StatusPill from '../components/ui/StatusPill';
import { MoreHorizontal, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const columns = [
  'Lead', 'Opportunity', 'Tender Submitted', 'Negotiation', 'Contract Won', 'Lost'
];

const Commercial: React.FC = () => {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary">Commercial Pipeline</h1>
        <button className="flex items-center gap-2 bg-neon-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          <Plus size={18} /> New Opportunity
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 min-w-max h-full pb-4">
          {columns.map((col) => {
            const items = Opportunities.filter(o => o.status === col);
            return (
              <div key={col} className="w-80 flex flex-col bg-surface/50 rounded-xl border border-border h-full">
                {/* Header */}
                <div className="p-4 border-b border-border flex justify-between items-center bg-surface rounded-t-xl">
                  <span className="font-semibold text-secondary text-sm">{col}</span>
                  <span className="bg-void text-tertiary text-xs px-2 py-0.5 rounded-full border border-border">
                    {items.length}
                  </span>
                </div>
                
                {/* Column Body */}
                <div className="p-3 flex-1 overflow-y-auto space-y-3 bg-void/30">
                  {items.map((item) => (
                    <motion.div 
                      key={item.id}
                      layoutId={item.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="bg-surface p-4 rounded-lg border border-border shadow-sm hover:shadow-md hover:border-neon-blue/50 group cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-mono text-neon-blue px-1.5 py-0.5 rounded bg-neon-blue/10">
                            {item.client}
                         </span>
                         <button className="text-tertiary hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal size={16} />
                         </button>
                      </div>
                      <h4 className="text-primary font-medium text-sm mb-3 leading-tight">{item.title}</h4>
                      
                      <div className="flex items-center justify-between mb-3">
                         <span className="text-tertiary text-xs">Prob.</span>
                         <div className="flex items-center gap-1.5">
                            <div className="w-16 h-1.5 bg-void border border-border rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${item.probability > 75 ? 'bg-neon-green' : item.probability > 40 ? 'bg-neon-orange' : 'bg-tertiary'}`} 
                                    style={{ width: `${item.probability}%` }}
                                ></div>
                            </div>
                            <span className="text-xs text-secondary font-mono">{item.probability}%</span>
                         </div>
                      </div>

                      <div className="pt-3 border-t border-border flex items-center justify-between">
                          <span className="text-primary font-bold text-sm">
                            ${(item.value / 1000).toFixed(0)}k
                          </span>
                          <span className="text-[10px] text-tertiary uppercase tracking-wider">
                            {item.dueDate}
                          </span>
                      </div>
                    </motion.div>
                  ))}
                  
                  {items.length === 0 && (
                    <div className="h-24 flex items-center justify-center border-2 border-dashed border-border rounded-lg text-tertiary text-sm">
                        Empty
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Commercial;