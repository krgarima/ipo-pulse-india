import React from 'react';
import { Activity } from 'lucide-react';
import { IPOExchange, IPOStatus } from '../types';

interface PlatformBadgeProps {
  exchange: IPOExchange;
  status: IPOStatus;
}

const PlatformBadge: React.FC<PlatformBadgeProps> = ({ exchange, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case IPOStatus.OPEN:
        return 'bg-[#E6F9F5] text-s45-teal border-s45-accent/30';
      case IPOStatus.UPCOMING:
        return 'bg-[#E6F4FF] text-s45-link border-s45-link/30';
      case IPOStatus.LISTED:
        return 'bg-[#F0FFEB] text-s45-accent border-s45-accent/30';
      case IPOStatus.CLOSED:
        return 'bg-s45-offwhite text-gray-600 border-s45-border';
      default:
        return 'bg-s45-offwhite text-gray-600 border-s45-border';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case IPOStatus.OPEN:
        return 'Live';
      case IPOStatus.UPCOMING:
        return 'Upcoming';
      case IPOStatus.LISTED:
        return 'Listed';
      case IPOStatus.CLOSED:
        return 'Closed';
      default:
        return status;
    }
  };

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border ${getStatusColor()}`}>
      <Activity size={14} className="animate-pulse" />
      <span>{exchange} {getStatusText()}</span>
    </div>
  );
};

export default PlatformBadge;
