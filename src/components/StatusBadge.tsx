import React from 'react';

interface StatusBadgeProps {
  status: 'upcoming' | 'ongoing' | 'ended' | 'cancelled' | 'approved' | 'pending' | 'rejected' | 'waitlist' | 'signed_in';
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  upcoming: { label: '即将开始', color: 'text-blue-600', bg: 'bg-blue-50' },
  ongoing: { label: '进行中', color: 'text-green-600', bg: 'bg-green-50' },
  ended: { label: '已结束', color: 'text-gray-600', bg: 'bg-gray-100' },
  cancelled: { label: '已取消', color: 'text-red-600', bg: 'bg-red-50' },
  approved: { label: '已通过', color: 'text-green-600', bg: 'bg-green-50' },
  pending: { label: '待审核', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  rejected: { label: '已拒绝', color: 'text-red-600', bg: 'bg-red-50' },
  waitlist: { label: '候补', color: 'text-orange-600', bg: 'bg-orange-50' },
  signed_in: { label: '已签到', color: 'text-emerald-600', bg: 'bg-emerald-50' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const config = statusConfig[status] || { label: status, color: 'text-gray-600', bg: 'bg-gray-100' };
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${config.color} ${config.bg} ${sizeClasses}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.color.replace('text-', 'bg-')} mr-1.5`}></span>
      {config.label}
    </span>
  );
};
