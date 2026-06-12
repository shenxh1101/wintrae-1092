import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ChevronRight, Filter } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDate } from '../../utils/date';

const MyRegistrations: React.FC = () => {
  const { registrations } = useUserStore();
  const [filter, setFilter] = useState<string>('all');

  const filteredRegistrations = useMemo(() => {
    if (filter === 'all') return registrations;
    return registrations.filter((r) => r.status === filter);
  }, [registrations, filter]);

  const tabs = [
    { key: 'all', label: '全部' },
    { key: 'approved', label: '已通过' },
    { key: 'waitlist', label: '候补中' },
    { key: 'signed_in', label: '已签到' },
    { key: 'cancelled', label: '已取消' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">我的报名</h1>
          <p className="text-gray-500">查看你报名的所有活动</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`flex-shrink-0 px-5 py-3 text-sm font-medium transition-colors relative ${
                  filter === tab.key
                    ? 'text-orange-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {filter === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredRegistrations.length > 0 ? (
            filteredRegistrations.map((reg) => (
              <div
                key={reg.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                <Link to={`/activity/${reg.activityId}`} className="flex">
                  <div className="w-40 h-32 flex-shrink-0">
                    <img
                      src={reg.activityCover}
                      alt={reg.activityTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-gray-800 line-clamp-1">
                          {reg.activityTitle}
                        </h3>
                        <StatusBadge status={reg.status} size="sm" />
                      </div>
                      <div className="space-y-1.5 text-sm text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(reg.createdAt)} 报名</span>
                        </div>
                        {reg.status === 'waitlist' && reg.waitlistPosition && (
                          <div className="flex items-center gap-1.5 text-orange-500">
                            <Clock className="w-4 h-4" />
                            <span>候补第 {reg.waitlistPosition} 位</span>
                          </div>
                        )}
                        {reg.signInTime && (
                          <div className="flex items-center gap-1.5 text-green-600">
                            <MapPin className="w-4 h-4" />
                            <span>签到时间：{formatDate(reg.signInTime)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <span className="text-sm text-orange-500 flex items-center gap-1">
                        查看详情
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="font-bold text-gray-800 mb-2">暂无报名记录</h3>
              <p className="text-gray-500 mb-6">快去发现感兴趣的活动吧</p>
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                浏览活动
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyRegistrations;
