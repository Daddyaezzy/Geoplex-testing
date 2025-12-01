import React from 'react';

type StatusType = 
  | 'Approved' | 'Done' | 'Safe' | 'Contract Won' | 'Paid' | 'Available' | 'Active' | 'Ready' // Green
  | 'Review' | 'In-Transit' | 'Traveling' | 'Negotiation' | 'Sent' | 'Maintenance' | 'Medium' | 'Planning' // Orange
  | 'High' | 'Stuck' | 'Danger' | 'Lost' | 'Rejected' | 'Deployed' // Red/Pink
  | 'Draft' | 'Open' | 'Lead' | 'Assigned' | 'Opportunity' | 'Low' // Blue/Grey
  | 'Tender Submitted' | 'Signed'; // Purple

interface StatusPillProps {
  status: string;
  size?: 'sm' | 'md';
}

const getColors = (status: string) => {
  const s = status as StatusType;
  switch (s) {
    case 'Approved':
    case 'Done':
    case 'Safe':
    case 'Contract Won':
    case 'Paid':
    case 'Available':
    case 'Ready':
    case 'Active':
      return 'bg-neon-green/20 text-neon-green border-neon-green/30';
    
    case 'Review':
    case 'In-Transit':
    case 'Traveling':
    case 'Negotiation':
    case 'Sent':
    case 'Maintenance':
    case 'Medium':
    case 'Planning':
      return 'bg-neon-orange/20 text-neon-orange border-neon-orange/30';
    
    case 'High':
    case 'Stuck':
    case 'Danger':
    case 'Lost':
    case 'Rejected':
    case 'Deployed':
      return 'bg-neon-red/20 text-neon-red border-neon-red/30';
      
    case 'Tender Submitted':
    case 'Signed':
      return 'bg-neon-purple/20 text-neon-purple border-neon-purple/30';

    default: // Blue/Grey/Neutral
      return 'bg-neon-blue/20 text-neon-blue border-neon-blue/30';
  }
};

const StatusPill: React.FC<StatusPillProps> = ({ status, size = 'md' }) => {
  const colors = getColors(status);
  
  return (
    <span className={`
      inline-flex items-center justify-center 
      rounded-full border font-medium whitespace-nowrap
      ${colors}
      ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}
    `}>
      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${colors.split(' ')[1].replace('text-', 'bg-')}`}></span>
      {status}
    </span>
  );
};

export default StatusPill;