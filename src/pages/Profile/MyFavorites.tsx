import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useActivityStore } from '../../store/useActivityStore';
import { useUserStore } from '../../store/useUserStore';
import { ActivityCard } from '../../components/ActivityCard';

const MyFavorites: React.FC = () => {
  const { activities, toggleFavorite } = useActivityStore();
  const { favoriteActivityIds, isActivityFavorite } = useUserStore();

  const favoriteActivities = useMemo(() => {
    return activities
      .filter((a) => favoriteActivityIds.includes(a.id))
      .map((a) => ({ ...a, isFavorite: true }));
  }, [activities, favoriteActivityIds]);

  const handleToggleFavorite = (activityId: string) => {
    toggleFavorite(activityId);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">我的收藏</h1>
          <p className="text-gray-500">你收藏了 {favoriteActivities.length} 个活动</p>
        </div>

        {favoriteActivities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onToggleFavorite={() => handleToggleFavorite(activity.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="text-6xl mb-4">💝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">还没有收藏</h3>
            <p className="text-gray-500 mb-6">收藏喜欢的活动，随时查看动态</p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              去发现活动
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFavorites;
