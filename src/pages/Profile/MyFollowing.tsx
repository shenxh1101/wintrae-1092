import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import { useClubStore } from '../../store/useClubStore';
import { useUserStore } from '../../store/useUserStore';
import { ClubCard } from '../../components/ClubCard';

const MyFollowing: React.FC = () => {
  const { clubs, toggleFollow } = useClubStore();
  const { followingClubIds, isClubFollowed, toggleFollow: userToggleFollow } = useUserStore();

  const followingClubs = useMemo(() => {
    return clubs
      .filter((c) => followingClubIds.includes(c.id))
      .map((c) => ({ ...c, isFollowed: true }));
  }, [clubs, followingClubIds]);

  const handleToggleFollow = (clubId: string) => {
    toggleFollow(clubId);
    userToggleFollow(clubId);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">关注的社团</h1>
          <p className="text-gray-500">你关注了 {followingClubs.length} 个社团</p>
        </div>

        {followingClubs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {followingClubs.map((club) => (
              <ClubCard
                key={club.id}
                club={club}
                onToggleFollow={() => handleToggleFollow(club.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">还没有关注</h3>
            <p className="text-gray-500 mb-6">关注感兴趣的社团，及时获取活动动态</p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              发现社团
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFollowing;
