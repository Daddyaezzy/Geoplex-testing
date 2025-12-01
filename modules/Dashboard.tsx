import React from 'react';
import { KPIData, RevenueData, Permits } from '../data/megaMockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, ArrowRight, Zap, AlertTriangle, ShieldAlert, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary">Mission Control</h1>
        <div className="text-sm text-tertiary">System Status: <span className="text-neon-green">Optimal</span></div>
      </div>

      {/* KPI Ticker - Widget A */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIData.map((kpi, idx) => (
          <motion.div 
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-surface border border-border p-5 rounded-xl hover:border-secondary transition-colors group"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-tertiary text-sm font-medium">{kpi.label}</span>
              <span className={`flex items-center text-xs font-bold px-1.5 py-0.5 rounded ${
                kpi.trend === 'up' ? 'bg-neon-green/10 text-neon-green' : 
                kpi.trend === 'down' ? 'bg-neon-red/10 text-neon-red' : 'bg-hover text-tertiary'
              }`}>
                {kpi.trend === 'up' && <TrendingUp size={12} className="mr-1" />}
                {kpi.trend === 'down' && <TrendingDown size={12} className="mr-1" />}
                {kpi.trendValue}
              </span>
            </div>
            <div className="text-3xl font-bold text-primary group-hover:scale-105 transition-transform origin-left">{kpi.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Pace - Widget C */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6 relative overflow-hidden">
            <h3 className="text-lg font-semibold text-primary mb-6">Revenue Pace (Actual vs Budget)</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RevenueData}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00C875" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00C875" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#579BFC" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#579BFC" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--color-text-tertiary)" tick={{fontSize: 12}} />
                  <YAxis stroke="var(--color-text-tertiary)" tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                    itemStyle={{ color: 'var(--color-text-primary)' }}
                  />
                  <Area type="monotone" dataKey="actual" stroke="#00C875" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" />
                  <Area type="monotone" dataKey="budget" stroke="#579BFC" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorBudget)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
        </div>

        {/* HSE Radar & Approvals - Widget D & E */}
        <div className="space-y-6">
           {/* HSE Radar */}
           <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                  <ShieldAlert className="text-neon-red" size={20} /> HSE Radar
                </h3>
                <span className="text-xs text-neon-red animate-pulse font-mono">LIVE</span>
              </div>
              <div className="space-y-3">
                {Permits.slice(0, 3).map(p => (
                  <div key={p.id} className="bg-void border border-border rounded-lg p-3 flex justify-between items-center group hover:border-neon-red transition-colors cursor-pointer">
                    <div>
                      <div className="text-sm font-medium text-primary group-hover:text-neon-red transition-colors">{p.type}</div>
                      <div className="text-xs text-tertiary">{p.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono text-neon-orange">Expires in</div>
                      <div className="text-sm font-mono text-primary">04:12:00</div>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           {/* Approvals */}
           <div className="bg-surface border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-primary mb-4">My Approvals</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 p-2 hover:bg-hover rounded-lg cursor-pointer transition-colors">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple">
                    <Zap size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-primary">Job #2024-099 SQP</p>
                    <p className="text-xs text-tertiary">Waiting for sign-off</p>
                  </div>
                  <ArrowRight size={16} className="text-tertiary" />
                </li>
                <li className="flex items-center gap-3 p-2 hover:bg-hover rounded-lg cursor-pointer transition-colors">
                  <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue">
                    <DollarSign size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-primary">PO #442 Approval</p>
                    <p className="text-xs text-tertiary">$42,000 value</p>
                  </div>
                  <ArrowRight size={16} className="text-tertiary" />
                </li>
              </ul>
           </div>
        </div>
      </div>

      {/* Fleet Utilization Battery - Widget B */}
      <div className="bg-surface border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-primary mb-6">Fleet Utilization Battery</h3>
        <div className="space-y-6">
          {/* Row 1 */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-tertiary">Drilling Tools</span>
              <span className="text-primary font-mono">100% Capacity</span>
            </div>
            <div className="h-10 w-full bg-void rounded-md flex overflow-hidden border border-border">
              <div className="h-full bg-neon-green flex items-center justify-center text-void font-bold text-xs" style={{ width: '60%' }}>
                DEPLOYED 60%
              </div>
              <div className="h-full bg-neon-orange flex items-center justify-center text-void font-bold text-xs" style={{ width: '10%' }}>
                MAINT
              </div>
              <div className="h-full bg-hover flex items-center justify-center text-tertiary font-bold text-xs relative" style={{ width: '30%' }}>
                IDLE
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              </div>
            </div>
          </div>
          
           {/* Row 2 */}
           <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-tertiary">Fishing Tools</span>
              <span className="text-primary font-mono">100% Capacity</span>
            </div>
            <div className="h-10 w-full bg-void rounded-md flex overflow-hidden border border-border">
              <div className="h-full bg-neon-green flex items-center justify-center text-void font-bold text-xs" style={{ width: '80%' }}>
                DEPLOYED 80%
              </div>
              <div className="h-full bg-neon-orange flex items-center justify-center text-void font-bold text-xs" style={{ width: '5%' }}>
                M
              </div>
              <div className="h-full bg-hover flex items-center justify-center text-tertiary font-bold text-xs relative" style={{ width: '15%' }}>
                IDLE
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;