import React from 'react';
import { Assets as AssetData } from '../data/megaMockData';
import StatusPill from '../components/ui/StatusPill';
import { Search, AlertCircle, CheckCircle } from 'lucide-react';

const Assets: React.FC = () => {
  // Helper for traffic light logic
  const getCalibrationStatus = (dateStr: string) => {
    const today = new Date();
    const calDate = new Date(dateStr);
    const diffTime = calDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { color: 'bg-red-500/20 text-red-500 border-red-500/50', icon: AlertCircle, text: 'Expired' };
    if (diffDays < 7) return { color: 'bg-neon-red/20 text-neon-red border-neon-red/50', icon: AlertCircle, text: `${diffDays} days left` };
    if (diffDays < 30) return { color: 'bg-neon-orange/20 text-neon-orange border-neon-orange/50', icon: AlertCircle, text: `${diffDays} days left` };
    return { color: 'text-tertiary', icon: CheckCircle, text: 'Valid' };
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary">Assets & Calibration</h1>
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={16} />
            <input type="text" placeholder="Search serial..." className="bg-surface border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-primary placeholder-tertiary focus:border-neon-blue outline-none w-64" />
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left">
            <thead>
                <tr className="bg-void border-b border-border text-xs text-tertiary uppercase">
                    <th className="p-4">Asset Name</th>
                    <th className="p-4">Serial #</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Calibration</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-border">
                {AssetData.map((asset) => {
                    const calStatus = getCalibrationStatus(asset.calibrationDate);
                    const isExpired = calStatus.text === 'Expired';
                    
                    return (
                        <tr key={asset.id} className={`group hover:bg-hover transition-colors ${isExpired ? 'opacity-60 bg-red-900/10' : ''}`}>
                            <td className="p-4">
                                <div className="font-medium text-primary group-hover:text-neon-blue transition-colors">{asset.name}</div>
                                <div className="text-xs text-tertiary">{asset.id}</div>
                            </td>
                            <td className="p-4 text-sm font-mono text-secondary">{asset.serialNumber}</td>
                            <td className="p-4 text-sm text-secondary">{asset.category}</td>
                            <td className="p-4 text-sm text-secondary">{asset.location}</td>
                            <td className="p-4">
                                <StatusPill status={asset.status} size="sm" />
                            </td>
                            <td className="p-4">
                                <div className={`inline-flex items-center gap-2 px-2 py-1 rounded border text-xs font-medium ${calStatus.color}`}>
                                    <calStatus.icon size={12} />
                                    <span>{asset.calibrationDate} ({calStatus.text})</span>
                                </div>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default Assets;