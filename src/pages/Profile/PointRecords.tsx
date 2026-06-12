import React, { useMemo } from 'react';
import { Award, TrendingUp, Gift, Star } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';
import { formatDate } from '../../utils/date';

const levelInfo: Record<string, { label: string; color: string; bgColor: string; minPoints: number }> = {
  bronze: { label: '青铜', color: 'text-amber-700', bgColor: 'bg-amber-100', minPoints: 0 },
  silver: { label: '白银', color: 'text-gray-600', bgColor: 'bg-gray-200', minPoints: 500 },
  gold: { label: '黄金', color: 'text-yellow-600', bgColor: 'bg-yellow-100', minPoints: 1000 },
  platinum: { label: '钻石', color: 'text-cyan-600', bgColor: 'bg-cyan-100', minPoints: 2000 },
};

const PointRecords: React.FC = () => {
  const { currentUser, pointRecords } = useUserStore();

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

  const groupedRecords = useMemo(() => {
    const groups: Record<string, typeof pointRecords> = {};
    pointRecords.forEach((record) => {
      const date = formatDate(record.createdAt);
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(record);
    });
    return groups;
  }, [pointRecords]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">积分记录</h1>
          <p className="text-gray-500">查看你的积分获取明细</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-6 text-white mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <p className="text-white/80 text-sm">当前积分</p>
              <p className="text-4xl font-bold">{currentUser.points}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${level.bgColor} ${level.color}`}>
              {level.label}会员
            </div>
            {nextLevel && (
              <span className="text-sm text-white/80">
                距 {nextLevel.label} 还需 {nextLevel.minPoints - currentUser.points} 积分
              </span>
            )}
          </div>

          {nextLevel && (
            <div className="mt-3">
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">+{pointRecords.reduce((sum, r) => sum + r.points, 0)}</p>
            <p className="text-sm text-gray-500">累计获得</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">{pointRecords.length}</p>
            <p className="text-sm text-gray-500">获得次数</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-center">
            <Gift className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">0</p>
            <p className="text-sm text-gray-500">已兑换</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">积分明细</h3>
          </div>
          
          <div className="divide-y divide-gray-50">
            {Object.entries(groupedRecords).map(([date, records]) => (
              <div key={date}>
                <div className="px-5 py-2.5 bg-gray-50/50">
                  <span className="text-sm text-gray-500">{date}</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {records.map((record) => (
                    <div key={record.id} className="px-5 py-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                        <span className="text-green-600 font-bold text-sm">+{record.points}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800">{record.reason}</p>
                        {record.activityTitle && (
                          <p className="text-sm text-gray-500 truncate">{record.activityTitle}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PointRecords;
