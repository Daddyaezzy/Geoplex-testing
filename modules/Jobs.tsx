import React, { useState } from 'react';
import { Jobs as JobsData } from '../data/megaMockData';
import { Job } from '../types';
import StatusPill from '../components/ui/StatusPill';
import { X, MessageSquare, FileText, Settings, Sliders, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Jobs: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <div className="relative h-full min-h-[80vh]">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary">API Q2 Job Cycle</h1>
        <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-surface border border-border rounded text-sm text-secondary hover:text-primary flex items-center gap-2">
                <Sliders size={16} /> Filter
            </button>
            <button className="px-3 py-1.5 bg-neon-green text-void font-bold rounded text-sm hover:bg-green-400 flex items-center gap-2">
                <PlayCircle size={16} /> New Job
            </button>
        </div>
      </div>

      {/* The Board - Monday.com Style Table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-void border-b border-border text-xs text-tertiary uppercase tracking-wider">
                <th className="p-4 sticky left-0 bg-void z-10 border-r border-border min-w-[200px]">Job ID / Client</th>
                <th className="p-4 min-w-[120px]">SQP Status</th>
                <th className="p-4 min-w-[120px]">Risk</th>
                <th className="p-4 min-w-[140px]">Asset Mob</th>
                <th className="p-4 min-w-[140px]">Crew Mob</th>
                <th className="p-4 min-w-[140px]">Svc Ticket</th>
                <th className="p-4 min-w-[120px]">Finance</th>
                <th className="p-4 w-full">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {JobsData.map((job) => (
                <tr 
                  key={job.id} 
                  onClick={() => setSelectedJob(job)}
                  className="group hover:bg-hover cursor-pointer transition-colors"
                >
                  <td className="p-4 sticky left-0 bg-surface group-hover:bg-void transition-colors border-r border-border z-10">
                    <div className="flex items-center gap-3">
                        <img src={job.logo} alt="client" className="w-8 h-8 rounded-full border border-border" />
                        <div>
                            <div className="text-sm font-bold text-primary group-hover:text-neon-blue transition-colors">{job.id}</div>
                            <div className="text-xs text-tertiary">{job.client}</div>
                        </div>
                    </div>
                  </td>
                  <td className="p-4"><StatusPill status={job.sqpStatus} size="sm" /></td>
                  <td className="p-4"><StatusPill status={job.riskLevel} size="sm" /></td>
                  <td className="p-4"><StatusPill status={job.assetMob} size="sm" /></td>
                  <td className="p-4"><StatusPill status={job.crewMob} size="sm" /></td>
                  <td className="p-4"><StatusPill status={job.serviceTicket} size="sm" /></td>
                  <td className="p-4"><StatusPill status={job.invoicing} size="sm" /></td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-void rounded-full overflow-hidden">
                            <div 
                                className={`h-full rounded-full ${job.progress === 100 ? 'bg-neon-green' : 'bg-neon-blue'}`} 
                                style={{ width: `${job.progress}%` }}
                            ></div>
                        </div>
                        <span className="text-xs font-mono text-tertiary w-8">{job.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Job 360 Drawer */}
      <AnimatePresence>
        {selectedJob && (
          <>
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 0.5 }} 
                exit={{ opacity: 0 }}
                onClick={() => setSelectedJob(null)}
                className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />
            <motion.div 
                initial={{ x: '100%' }} 
                animate={{ x: 0 }} 
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-surface border-l border-border shadow-2xl flex flex-col"
            >
                {/* Drawer Header */}
                <div className="p-6 border-b border-border bg-void/50 flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <img src={selectedJob.logo} className="w-12 h-12 rounded-lg" alt="logo" />
                        <div>
                            <h2 className="text-xl font-bold text-primary">{selectedJob.description}</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm text-neon-blue font-mono">{selectedJob.id}</span>
                                <span className="text-tertiary">•</span>
                                <span className="text-sm text-tertiary">{selectedJob.location}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-hover rounded-full text-tertiary hover:text-primary">
                        <X size={20} />
                    </button>
                </div>

                {/* Drawer Tabs */}
                <div className="border-b border-border px-6 flex gap-6">
                    {['Updates', 'SQP', 'Resources', 'Financials'].map((tab, i) => (
                        <button 
                            key={tab} 
                            className={`py-4 text-sm font-medium border-b-2 transition-colors ${i === 0 ? 'text-neon-blue border-neon-blue' : 'text-tertiary border-transparent hover:text-primary'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Drawer Content */}
                <div className="flex-1 p-6 overflow-y-auto bg-void/30">
                    <div className="space-y-6">
                        {/* Fake Chat Feed */}
                        <div className="space-y-4">
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-tertiary/20 flex-shrink-0" />
                                <div className="bg-surface border border-border p-3 rounded-lg rounded-tl-none">
                                    <p className="text-sm text-secondary">SQP has been uploaded for review. Waiting for QA manager approval.</p>
                                    <span className="text-[10px] text-tertiary mt-1 block">2 hours ago</span>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex-shrink-0" />
                                <div className="bg-surface border border-border p-3 rounded-lg rounded-tl-none">
                                    <p className="text-sm text-secondary">Logistics confirms truck #441 is en route to Port Harcourt base to pick up the jar.</p>
                                    <span className="text-[10px] text-tertiary mt-1 block">5 hours ago</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions Grid inside Drawer */}
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="p-4 border border-dashed border-tertiary/30 rounded-lg hover:bg-hover cursor-pointer flex items-center gap-3">
                                <FileText className="text-neon-green" />
                                <span className="text-sm font-medium text-primary">View Service Ticket</span>
                            </div>
                            <div className="p-4 border border-dashed border-tertiary/30 rounded-lg hover:bg-hover cursor-pointer flex items-center gap-3">
                                <Settings className="text-neon-orange" />
                                <span className="text-sm font-medium text-primary">Manage Assets</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Drawer Footer */}
                <div className="p-4 border-t border-border bg-surface flex justify-end gap-3">
                    <button className="px-4 py-2 rounded-lg border border-border text-secondary hover:bg-hover hover:text-primary text-sm">Download Report</button>
                    <button className="px-4 py-2 rounded-lg bg-neon-blue text-white hover:bg-blue-600 text-sm font-medium">Update Status</button>
                </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Jobs;