import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Users, Bookmark } from 'lucide-react';
import type { Activity } from '../types';
import { formatDateTime } from '../utils/date';
import { categoryLabels } from '../types';

interface ActivityCardProps {
  activity: Activity;
  onToggleFavorite?: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onToggleFavorite }) => {
  const progress = (activity.registeredCount / activity.capacity) * 100;
  const isFull = activity.registeredCount >= activity.capacity;

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <Link to={`/activity/${activity.id}`} className="block relative overflow-hidden">
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={activity.cover}
            alt={activity.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
        
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
            {categoryLabels[activity.category] || activity.category}
          </span>
          {isFull && (
            <span className="px-3 py-1 bg-red-500/90 backdrop-blur-sm rounded-full text-xs font-medium text-white">
              名额已满
            </span>
          )}
        </div>
        
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.();
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          {activity.isFavorite ? (
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          ) : (
            <Bookmark className="w-4 h-4 text-gray-600" />
          )}
        </button>

        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-1.5 text-white/90 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate">{activity.location}</span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/activity/${activity.id}`}>
          <h3 className="font-bold text-gray-800 text-base mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors">
            {activity.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
          <Clock className="w-4 h-4" />
          <span className="truncate">{formatDateTime(activity.startTime)}</span>
        </div>

        <Link to={`/club/${activity.clubId}`} className="flex items-center gap-2 mb-4">
          <img
            src={activity.clubLogo}
            alt={activity.clubName}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-sm text-gray-600">{activity.clubName}</span>
        </Link>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-500">
              <Users className="w-4 h-4" />
              <span>{activity.registeredCount}/{activity.capacity}人</span>
            </div>
            {activity.waitlistCount > 0 && (
              <span className="text-orange-500 text-xs">候补 {activity.waitlistCount} 人</span>
            )}
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isFull ? 'bg-red-400' : 'bg-gradient-to-r from-orange-400 to-orange-500'
              }`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
