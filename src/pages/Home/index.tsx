import React, { useMemo } from 'react';
import { Search, Flame, Clock, Sparkles, TrendingUp } from 'lucide-react';
import { useActivityStore } from '@/store/useActivityStore';
import { useUserStore } from '@/store/useUserStore';
import { ActivityCard } from '@/components/ActivityCard';
import { Calendar } from '@/components/Calendar';
import type { ActivityCategory } from '@/types';
import { categoryLabels } from '@/types';

const categories: ActivityCategory[] = ['all', 'academic', 'technology', 'sports', 'art', 'volunteer', 'entertainment'];

const categoryIcons: Record<string, string> = {
  all: '📚',
  academic: '🎓',
  technology: '💻',
  sports: '⚽',
  art: '🎨',
  volunteer: '💝',
  entertainment: '🎉',
};

const Home: React.FC = () => {
  const {
    selectedCategory,
    selectedDate,
    sortBy,
    searchQuery,
    setSelectedCategory,
    setSelectedDate,
    setSortBy,
    setSearchQuery,
    getFilteredActivities,
    toggleFavorite,
  } = useActivityStore();

  const { isActivityFavorite } = useUserStore();

  const filteredActivities = useMemo(() => {
    const activities = getFilteredActivities();
    return activities.map((a) => ({
      ...a,
      isFavorite: isActivityFavorite(a.id),
    }));
  }, [getFilteredActivities, isActivityFavorite]);

  const handleToggleFavorite = (activityId: string) => {
    toggleFavorite(activityId);
  };

  const hotActivities = useMemo(() => {
    return [...filteredActivities]
      .sort((a, b) => b.registeredCount - a.registeredCount)
      .slice(0, 3);
  }, [filteredActivities]);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative pt-24 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-teal-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm text-orange-600 mb-4 shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span>发现精彩校园生活</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              校园活动
              <span className="bg-gradient-to-r from-orange-500 to-teal-500 bg-clip-text text-transparent"> 一触即达</span>
            </h1>
            <p className="text-gray-500 text-lg">
              探索精彩活动，加入心仪社团，让大学生活更加丰富多彩
            </p>
          </div>

          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索活动、社团..."
                className="w-full pl-14 pr-6 py-4 bg-white rounded-2xl shadow-lg shadow-gray-200/50 focus:outline-none focus:ring-4 focus:ring-orange-500/20 text-base"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-md shadow-orange-200'
                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
                }`}
              >
                <span>{categoryIcons[cat]}</span>
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={(date) => {
                  if (selectedDate && selectedDate.toDateString() === date.toDateString()) {
                    setSelectedDate(null);
                  } else {
                    setSelectedDate(date);
                  }
                }}
              />

              {hotActivities.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <h3 className="font-bold text-gray-800">热门活动</h3>
                  </div>
                  <div className="space-y-3">
                    {hotActivities.map((activity, index) => (
                      <div
                        key={activity.id}
                        className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-sm font-bold ${
                          index === 0 ? 'bg-orange-100 text-orange-600' :
                          index === 1 ? 'bg-gray-100 text-gray-600' :
                          'bg-amber-100 text-amber-600'
                        }`}>
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{activity.title}</p>
                          <p className="text-xs text-gray-500">{activity.registeredCount}人报名</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedDate ? selectedDate.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' }) + ' 活动' : '全部活动'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  共 {filteredActivities.length} 个活动
                </p>
              </div>
              
              <div className="flex items-center gap-2 bg-white rounded-xl p-1 shadow-sm">
                <button
                  onClick={() => setSortBy('time')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    sortBy === 'time'
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  时间
                </button>
                <button
                  onClick={() => setSortBy('hot')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    sortBy === 'hot'
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  热度
                </button>
              </div>
            </div>

            {filteredActivities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredActivities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    onToggleFavorite={() => handleToggleFavorite(activity.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">暂无活动</h3>
                <p className="text-gray-500">当前筛选条件下没有找到活动</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
