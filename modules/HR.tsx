import React from 'react';
import { Employees } from '../data/megaMockData';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const HR: React.FC = () => {
  // Helper to check expiry
  const checkCert = (dateStr: string) => {
    if (dateStr === 'N/A') return 'neutral';
    const date = new Date(dateStr);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'expired';
    if (diffDays < 60) return 'warning';
    return 'valid';
  };

  const renderIcon = (status: string) => {
    if (status === 'expired') return <XCircle size={18} className="text-neon-red" />;
    if (status === 'warning') return <AlertCircle size={18} className="text-neon-orange" />;
    if (status === 'valid') return <CheckCircle size={18} className="text-neon-green" />;
    return <span className="text-tertiary">-</span>;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary">Competency Matrix</h1>
      
      <div className="bg-surface border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-left">
            <thead>
                <tr className="bg-void border-b border-border text-xs text-tertiary uppercase">
                    <th className="p-4 bg-void sticky left-0 z-10 border-r border-border">Employee</th>
                    <th className="p-4 text-center">BOSIET</th>
                    <th className="p-4 text-center">HUET</th>
                    <th className="p-4 text-center">IWCF Level 3/4</th>
                    <th className="p-4 text-center">Medical (Fit-to-Work)</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-border">
                {Employees.map(emp => (
                    <tr key={emp.id} className="hover:bg-hover transition-colors">
                        <td className="p-4 sticky left-0 bg-surface border-r border-border z-10">
                            <div className="flex items-center gap-3">
                                <img src={emp.avatar} className="w-8 h-8 rounded-full" alt="avatar" />
                                <div>
                                    <div className="font-medium text-primary text-sm">{emp.name}</div>
                                    <div className="text-xs text-tertiary">{emp.role}</div>
                                </div>
                            </div>
                        </td>
                        <td className="p-4 text-center">
                            <div className="flex flex-col items-center">
                                {renderIcon(checkCert(emp.certs.bosiet))}
                                <span className="text-[10px] text-tertiary mt-1">{emp.certs.bosiet}</span>
                            </div>
                        </td>
                        <td className="p-4 text-center">
                            <div className="flex flex-col items-center">
                                {renderIcon(checkCert(emp.certs.huet))}
                                <span className="text-[10px] text-tertiary mt-1">{emp.certs.huet}</span>
                            </div>
                        </td>
                         <td className="p-4 text-center">
                            <div className="flex flex-col items-center">
                                {renderIcon(checkCert(emp.certs.iwcf))}
                                <span className="text-[10px] text-tertiary mt-1">{emp.certs.iwcf}</span>
                            </div>
                        </td>
                         <td className="p-4 text-center">
                            <div className="flex flex-col items-center">
                                {renderIcon(checkCert(emp.certs.medical))}
                                <span className="text-[10px] text-tertiary mt-1">{emp.certs.medical}</span>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
      
      <div className="flex gap-4 text-xs text-tertiary p-2">
        <div className="flex items-center gap-1"><CheckCircle size={14} className="text-neon-green"/> Valid</div>
        <div className="flex items-center gap-1"><AlertCircle size={14} className="text-neon-orange"/> Expiring &lt; 60 Days</div>
        <div className="flex items-center gap-1"><XCircle size={14} className="text-neon-red"/> Expired</div>
      </div>
    </div>
  );
};

export default HR;