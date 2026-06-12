import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Users,
  Heart,
  Share2,
  Calendar,
  AlertCircle,
  QrCode,
  Camera,
  MessageSquare,
  Send,
  Bookmark,
} from 'lucide-react';
import { useActivityStore } from '../../store/useActivityStore';
import { useUserStore } from '../../store/useUserStore';
import { QRCodeModal } from '../../components/QRCodeModal';
import { StarRating } from '../../components/StarRating';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime, formatDate, formatTime } from '../../utils/date';
import { reviews as mockReviews, activityPhotos } from '../../data/users';

const ActivityDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getActivityById, toggleFavorite } = useActivityStore();
  const { isActivityFavorite, registerActivity, registrations } = useUserStore();

  const [showQRModal, setShowQRModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [activeTab, setActiveTab] = useState<'info' | 'photos' | 'reviews'>('info');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const activity = useMemo(() => {
    if (!id) return null;
    const act = getActivityById(id);
    if (!act) return null;
    return { ...act, isFavorite: isActivityFavorite(act.id) };
  }, [id, getActivityById, isActivityFavorite]);

  const userRegistration = useMemo(() => {
    if (!id) return null;
    return registrations.find((r) => r.activityId === id);
  }, [id, registrations]);

  if (!activity) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">活动不存在</h2>
          <p className="text-gray-500 mb-6">该活动可能已被删除或不存在</p>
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

  const isFull = activity.registeredCount >= activity.capacity;
  const progress = (activity.registeredCount / activity.capacity) * 100;

  const handleRegister = () => {
    if (!activity) return;
    registerActivity(activity.id, formData);
    setShowRegisterModal(false);
  };

  const handleToggleFavorite = () => {
    if (!activity) return;
    toggleFavorite(activity.id);
  };

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    setReviewText('');
    setRating(5);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={activity.cover}
          alt={activity.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-3">
              <StatusBadge status={activity.status} />
              {activity.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-3">
              {activity.title}
            </h1>
            <Link
              to={`/club/${activity.clubId}`}
              className="inline-flex items-center gap-2 text-white/90 hover:text-white"
            >
              <img
                src={activity.clubLogo}
                alt={activity.clubName}
                className="w-7 h-7 rounded-full border-2 border-white/30"
              />
              <span className="text-sm">{activity.clubName}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Clock className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                  <p className="text-xs text-gray-500 mb-1">时间</p>
                  <p className="text-sm font-medium text-gray-800">{formatDate(activity.startTime)}</p>
                  <p className="text-xs text-gray-500">
                    {formatTime(activity.startTime)} - {formatTime(activity.endTime)}
                  </p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <MapPin className="w-6 h-6 mx-auto text-teal-500 mb-2" />
                  <p className="text-xs text-gray-500 mb-1">地点</p>
                  <p className="text-sm font-medium text-gray-800 truncate">{activity.location}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Users className="w-6 h-6 mx-auto text-purple-500 mb-2" />
                  <p className="text-xs text-gray-500 mb-1">名额</p>
                  <p className="text-sm font-medium text-gray-800">
                    {activity.registeredCount}/{activity.capacity}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">报名进度</span>
                  <span className="font-medium text-gray-800">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isFull ? 'bg-red-400' : 'bg-gradient-to-r from-orange-400 to-orange-500'
                    }`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                {activity.waitlistCount > 0 && (
                  <p className="text-xs text-orange-500 mt-2">
                    候补队列：{activity.waitlistCount} 人等待
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                {userRegistration?.status === 'approved' ? (
                  <>
                    <button
                      onClick={() => setShowQRModal(true)}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <QrCode className="w-5 h-5" />
                      签到二维码
                    </button>
                    <button
                      onClick={handleToggleFavorite}
                      className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      {activity.isFavorite ? (
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      ) : (
                        <Bookmark className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </>
                ) : userRegistration?.status === 'waitlist' ? (
                  <div className="flex-1 py-3 bg-orange-100 text-orange-600 rounded-xl font-medium text-center flex items-center justify-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    候补中（第 {userRegistration.waitlistPosition} 位）
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setShowRegisterModal(true)}
                      disabled={isFull}
                      className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                        isFull
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:shadow-lg'
                      }`}
                    >
                      {isFull ? (
                        <>
                          <AlertCircle className="w-5 h-5" />
                          名额已满（候补报名）
                        </>
                      ) : (
                        <>
                          <Calendar className="w-5 h-5" />
                          立即报名
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleToggleFavorite}
                      className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      {activity.isFavorite ? (
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      ) : (
                        <Bookmark className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </>
                )}
                <button className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="flex border-b border-gray-100">
                {[
                  { key: 'info', label: '活动介绍', icon: Calendar },
                  { key: 'photos', label: '照片回顾', icon: Camera },
                  { key: 'reviews', label: '评价反馈', icon: MessageSquare },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as any)}
                      className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors relative ${
                        isActive ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {isActive && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-orange-500 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-6">
                {activeTab === 'info' && (
                  <div className="prose prose-gray max-w-none">
                    <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                      {activity.description}
                    </div>
                  </div>
                )}

                {activeTab === 'photos' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {activityPhotos
                      .filter((p) => p.activityId === activity.id)
                      .map((photo) => (
                        <div
                          key={photo.id}
                          className="aspect-video rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                        >
                          <img
                            src={photo.url}
                            alt={photo.caption}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    {activityPhotos.filter((p) => p.activityId === activity.id).length === 0 && (
                      <div className="text-center py-12">
                        <div className="text-5xl mb-3">📷</div>
                        <p className="text-gray-500">暂无活动照片</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-sm text-gray-600">评分</span>
                        <StarRating rating={rating} size="lg" interactive onChange={setRating} />
                        <span className="text-lg font-bold text-orange-500">{rating}.0</span>
                      </div>
                      <div className="flex gap-3">
                        <textarea
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          placeholder="分享你的活动体验..."
                          className="flex-1 p-3 bg-white rounded-xl border border-gray-200 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                        />
                        <button
                          onClick={handleSubmitReview}
                          disabled={!reviewText.trim()}
                          className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed self-end flex items-center gap-1"
                        >
                          <Send className="w-4 h-4" />
                          发布
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {mockReviews
                        .filter((r) => r.activityId === activity.id)
                        .map((review) => (
                          <div key={review.id} className="flex gap-3">
                            <img
                              src={review.userAvatar}
                              alt={review.userName}
                              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-gray-800 text-sm">
                                  {review.userName}
                                </span>
                                <StarRating rating={review.rating} size="sm" />
                              </div>
                              <p className="text-gray-600 text-sm mb-1">{review.content}</p>
                              <p className="text-xs text-gray-400">
                                {formatDateTime(review.createdAt)}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-4">活动提醒</h3>
                <p className="text-sm text-gray-500 mb-4">
                  活动开始前会发送提醒通知，确保你不会错过
                </p>
                <button className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                  🔔 开启提醒
                </button>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-5 text-white">
                <h3 className="font-bold mb-2">🎁 参与活动得积分</h3>
                <p className="text-sm text-white/80 mb-3">
                  报名并参加活动可获得积分奖励，积分可兑换精美礼品
                </p>
                <p className="text-2xl font-bold">+50 积分</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QRCodeModal
        activity={activity}
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
      />

      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowRegisterModal(false)}
          />
          <div className="relative bg-white rounded-3xl p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-4">报名活动</h3>
            <p className="text-gray-500 text-sm mb-6">{activity.title}</p>
            
            <div className="space-y-4">
              {activity.formFields.map((field) => (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-0.5">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      required={field.required}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                      rows={3}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      required={field.required}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                    >
                      <option value="">请选择</option>
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      value={formData[field.id] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      required={field.required}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowRegisterModal(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleRegister}
                className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                {isFull ? '候补报名' : '确认报名'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityDetail;
