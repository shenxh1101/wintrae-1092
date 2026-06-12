import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { X, Clock, MapPin } from 'lucide-react';
import type { Activity } from '../types';
import { formatDateTime } from '../utils/date';

interface QRCodeModalProps {
  activity: Activity;
  isOpen: boolean;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ activity, isOpen, onClose }) => {
  if (!isOpen) return null;

  const qrValue = JSON.stringify({
    activityId: activity.id,
    activityTitle: activity.title,
    timestamp: Date.now(),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-3xl p-8 max-w-sm w-full mx-4 animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center">
            <span className="text-white text-2xl">📋</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">签到二维码</h3>
          <p className="text-gray-500 text-sm mb-6">请扫描二维码完成活动签到</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <h4 className="font-bold text-gray-800 mb-2">{activity.title}</h4>
          <div className="space-y-1.5 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{formatDateTime(activity.startTime)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{activity.location}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white rounded-2xl shadow-lg border-4 border-orange-100">
            <QRCodeCanvas
              value={qrValue}
              size={200}
              level="H"
              includeMargin={false}
              fgColor="#2D3436"
            />
          </div>
        </div>

        <p className="text-center text-xs text-gray-400">
          二维码有效时间：活动开始前30分钟 - 活动结束
        </p>
      </div>
    </div>
  );
};
