import React, { useMemo } from 'react';
import {
  User,
  Calendar,
  Heart,
  Users,
  Award,
  Settings,
  LogOut,
  BookOpen,
  Star,
  ChevronRight,
  Clock,
  CheckCircle,
  XCircle,
  Bell,
  Shield,
  FileText,
  Link as LinkIcon,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';
import { useActivityStore } from '../../store/useActivityStore';
import { useClubStore } from '../../store/useClubStore';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime, formatDate } from '../../utils/date';

const levelInfo: Record<string, { label: string; color: string; bgColor: string; minPoints: number }> = {
  bronze: { label: '青铜', color: 'text-amber-700', bgColor: 'bg-amber-100', minPoints: 0 },
  silver: { label: '白银', color: 'text-gray-600', bgColor: 'bg-gray-200', minPoints: 500 },
  gold: { label: '黄金', color: 'text-yellow-600', bgColor: 'bg-yellow-100', minPoints: 1000 },
  platinum: { label: '钻石', color: 'text-cyan-600', bgColor: 'bg-cyan-100', minPoints: 2000 },
};

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, registrations, pointRecords, favoriteActivityIds, followingClubIds } = useUserStore();
  const { activities, toggleFavorite } = useActivityStore();
  const { clubs, toggleFollow } = useClubStore();

  const level = levelInfo[currentUser.level] || levelInfo.bronze;

  const nextLevel = useMemo(() => {
    const levels = ['bronze', 'silver', 'gold', 'platinum'];
    const currentIndex = levels.indexOf(currentUser.level);
    if (currentIndex < levels.length - 1) {
      return levelInfo[levels[currentIndex + 1]];
    }
    return null;
  }, [currentUser.level]);

  const progress = useMemo(() => {
    if (!nextLevel) return 100;
    const currentLevelPoints = level.minPoints;
    const nextLevelPoints = nextLevel.minPoints;
    const total = nextLevelPoints - currentLevelPoints;
    const current = currentUser.points - currentLevelPoints;
    return Math.round((current / total) * 100);
  }, [currentUser.points, nextLevel, level.minPoints]);

  const favoriteActivities = useMemo(() => {
    return activities.filter((a) => favoriteActivityIds.includes(a.id));
  }, [activities, favoriteActivityIds]);

  const followingClubs = useMemo(() => {
    return clubs.filter((c) => followingClubIds.includes(c.id));
  }, [clubs, followingClubIds]);

  const upcomingRegistrations = useMemo(() => {
    return registrations.filter((r) => r.status === 'approved' || r.status === 'waitlist');
  }, [registrations]);

  const menuItems = [
    { icon: Calendar, label: '我的报名', path: '/profile/registrations', badge: upcomingRegistrations.length },
    { icon: Heart, label: '我的收藏', path: '/profile/favorites', badge: favoriteActivities.length },
    { icon: Users, label: '关注社团', path: '/profile/following', badge: followingClubs.length },
    { icon: Award, label: '积分记录', path: '/profile/points' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-6 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-2xl border-4 border-white/30 object-cover"
                  />
                  <div>
                    <h2 className="text-xl font-bold">{currentUser.name}</h2>
                    <p className="text-white/80 text-sm">{currentUser.studentId}</p>
                  </div>
                </div>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${level.bgColor} ${level.color}`}>
                  <Star className="w-3.5 h-3.5" />
                  {level.label}会员
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">积分</span>
                  <span className="text-2xl font-bold text-orange-500">{currentUser.points}</span>
                </div>
                {nextLevel && (
                  <>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 text-right">
                      距 {nextLevel.label} 还需 {nextLevel.minPoints - currentUser.points} 积分
                    </p>
                  </>
                )}
              </div>

              <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path || (item.path !== '/profile' && location.pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-orange-500 bg-orange-50 border-l-2 border-orange-500'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="flex-1">{item.label}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-4">个人信息</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-600">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span>{currentUser.department}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <GraduationCap className="w-4 h-4 text-gray-400" />
                    <span>{currentUser.major}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{currentUser.phone}</span>
                  </div>
                </div>
                <button className="w-full mt-4 py-2.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <Settings className="w-4 h-4" />
                  编辑资料
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4">即将开始的活动</h3>
              {upcomingRegistrations.length > 0 ? (
                <div className="space-y-3">
                  {upcomingRegistrations.slice(0, 3).map((reg) => (
                    <Link
                      key={reg.id}
                      to={`/activity/${reg.activityId}`}
                      className="flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <img
                        src={reg.activityCover}
                        alt={reg.activityTitle}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-800 truncate">{reg.activityTitle}</h4>
                        <p className="text-sm text-gray-500">
                          {reg.status === 'waitlist' ? '候补中' : '已报名'}
                        </p>
                      </div>
                      <StatusBadge status={reg.status} size="sm" />
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">📅</div>
                  <p className="text-gray-500 text-sm">暂无即将开始的活动</p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1 text-orange-500 text-sm mt-2 hover:underline"
                  >
                    去发现活动 <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-500" />
                    参与统计
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-green-50 rounded-xl">
                    <p className="text-2xl font-bold text-green-600">12</p>
                    <p className="text-xs text-gray-500">已参与</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <p className="text-2xl font-bold text-blue-600">2</p>
                    <p className="text-xs text-gray-500">报名中</p>
                  </div>
                  <div className="text-center p-3 bg-amber-50 rounded-xl">
                    <p className="text-2xl font-bold text-amber-600">3</p>
                    <p className="text-xs text-gray-500">已收藏</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-500" />
                    积分明细
                  </h3>
                  <Link to="/profile/points" className="text-sm text-orange-500 hover:underline">
                    查看全部
                  </Link>
                </div>
                <div className="space-y-3">
                  {pointRecords.slice(0, 3).map((record) => (
                    <div key={record.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <span className="text-green-600 font-bold text-xs">+{record.points}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800 truncate">{record.reason}</p>
                        <p className="text-xs text-gray-400">{formatDate(record.createdAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-800 mb-4">我的收藏</h3>
              {favoriteActivities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favoriteActivities.slice(0, 4).map((activity) => (
                    <Link
                      key={activity.id}
                      to={`/activity/${activity.id}`}
                      className="flex gap-3 p-3 -m-1 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <img
                        src={activity.cover}
                        alt={activity.title}
                        className="w-20 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-800 text-sm truncate">{activity.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{formatDateTime(activity.startTime)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">💝</div>
                  <p className="text-gray-500 text-sm">还没有收藏活动</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GraduationCap = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const Phone = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default Profile;
