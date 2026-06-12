import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Star } from 'lucide-react';
import type { Club } from '../types';

interface ClubCardProps {
  club: Club;
  onToggleFollow?: () => void;
}

export const ClubCard: React.FC<ClubCardProps> = ({ club, onToggleFollow }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <Link to={`/club/${club.id}`} className="block relative h-28 overflow-hidden">
        <img
          src={club.cover}
          alt={club.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </Link>

      <div className="px-4 pb-4 -mt-8 relative">
        <Link to={`/club/${club.id}`} className="block">
          <img
            src={club.logo}
            alt={club.name}
            className="w-14 h-14 rounded-xl border-4 border-white shadow-md object-cover bg-white"
          />
        </Link>

        <div className="mt-2">
          <Link to={`/club/${club.id}`} className="block">
            <h3 className="font-bold text-gray-800 mb-1 group-hover:text-orange-500 transition-colors">
              {club.name}
            </h3>
          </Link>
          
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
            <Users className="w-4 h-4" />
            <span>{club.memberCount} 成员</span>
          </div>

          <p className="text-gray-500 text-sm line-clamp-2 mb-3">
            {club.description}
          </p>

          <button
            onClick={onToggleFollow}
            className={`w-full py-2 rounded-xl text-sm font-medium transition-all ${
              club.isFollowed
                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                : 'bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:shadow-md'
            }`}
          >
            {club.isFollowed ? '已关注' : '+ 关注'}
          </button>
        </div>
      </div>
    </div>
  );
};
