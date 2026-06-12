import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Info,
  Crown,
  UserPlus,
  Settings,
  BarChart3,
} from 'lucide-react';
import { useClubStore } from '../../store/useClubStore';
import { useActivityStore } from '../../store/useActivityStore';
import { useUserStore } from '../../store/useUserStore';
import { ActivityCard } from '../../components/ActivityCard';
import { categoryLabels } from '../../types';

const ClubDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getClubById, toggleFollow } = useClubStore();
  const { getActivitiesByClub } = useActivityStore();
  const { isClubFollowed, toggleFollow: userToggleFollow } = useUserStore();

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'activities' | 'members'>('activities');

  const club = useMemo(() => {
    if (!id) return null;
    const c = getClubById(id);
    if (!c) return null;
    return { ...c, isFollowed: isClubFollowed(c.id) };
  }, [id, getClubById, isClubFollowed]);

  const clubActivities = useMemo(() => {
    if (!id) return [];
    return getActivitiesByClub(id);
  }, [id, getActivitiesByClub]);

  const roleLabels: Record<string, { label: string; color: string }> = {
    president: { label: '社长', color: 'bg-orange-100 text-orange-600' },
    vice: { label: '副社长', color: 'bg-blue-100 text-blue-600' },
    member: { label: '成员', color: 'bg-gray-100 text-gray-600' },
  };

  const handleToggleFollow = () => {
    if (!club) return;
    toggleFollow(club.id);
    userToggleFollow(club.id);
  };

  if (!club) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">社团不存在</h2>
          <p className="text-gray-500 mb-6">该社团可能已被注销或不存在</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={club.cover}
          alt={club.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end gap-4 mb-8">
          <img
            src={club.logo}
            alt={club.name}
            className="w-28 h-28 rounded-2xl border-4 border-white shadow-lg object-cover bg-white"
          />
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">{club.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {club.memberCount} 成员
              </span>
              <span className="px-2.5 py-0.5 bg-gray-100 rounded-full text-xs">
                {categoryLabels[club.category] || club.category}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleToggleFollow}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 ${
                club.isFollowed
                  ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  : 'bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:shadow-lg'
              }`}
            >
              {club.isFollowed ? '已关注' : '+ 关注'}
            </button>
            <button
              onClick={() => setShowJoinModal(true)}
              className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              加入社团
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 pb-16">
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
              <div className="flex border-b border-gray-100 px-2">
                {[
                  { key: 'activities', label: '社团活动', icon: Calendar, count: clubActivities.length },
                  { key: 'members', label: '社团成员', icon: Users, count: club.members.length },
                  { key: 'info', label: '社团介绍', icon: Info },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as any)}
                      className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium transition-colors relative ${
                        isActive ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {tab.count !== undefined && (
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {tab.count}
                        </span>
                      )}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-6">
                {activeTab === 'activities' && (
                  <div>
                    {clubActivities.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {clubActivities.map((activity) => (
                          <ActivityCard key={activity.id} activity={activity} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-5xl mb-3">📅</div>
                        <p className="text-gray-500">暂无活动</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'members' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {club.members.map((member) => (
                      <div
                        key={member.id}
                        className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="relative inline-block mb-2">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-14 h-14 rounded-full object-cover mx-auto"
                          />
                          {member.role === 'president' && (
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                              <Crown className="w-3.5 h-3.5 text-white" />
                            </div>
                          )}
                        </div>
                        <h4 className="font-medium text-gray-800 text-sm">{member.name}</h4>
                        <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${roleLabels[member.role]?.color || 'bg-gray-100 text-gray-600'}`}>
                          {roleLabels[member.role]?.label || member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'info' && (
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {club.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-500" />
                  社团数据
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">成员数量</span>
                    <span className="font-bold text-gray-800">{club.memberCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">活动数量</span>
                    <span className="font-bold text-gray-800">{clubActivities.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">本月活动</span>
                    <span className="font-bold text-green-600">3 场</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl p-5 text-white">
                <h3 className="font-bold mb-2">🎯 社团招新</h3>
                <p className="text-sm text-white/80 mb-3">
                  加入我们，一起创造精彩的校园生活！
                </p>
                <button
                  onClick={() => setShowJoinModal(true)}
                  className="w-full py-2.5 bg-white/20 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/30 transition-colors"
                >
                  立即申请加入
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showJoinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowJoinModal(false)}
          />
          <div className="relative bg-white rounded-3xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-800 mb-2">申请加入社团</h3>
            <p className="text-gray-500 text-sm mb-6">{club.name}</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  申请理由 <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="请说明你为什么想加入这个社团..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none h-28 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  兴趣特长
                </label>
                <input
                  type="text"
                  placeholder="你的特长或相关经验"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowJoinModal(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowJoinModal(false)}
                className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                提交申请
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubDetail;
