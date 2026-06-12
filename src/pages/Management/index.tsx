import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Users,
  ListChecks,
  FileText,
  Clock,
  QrCode,
  Download,
  Search,
  Filter,
  Plus,
  GripVertical,
  Trash2,
  Settings,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock as ClockIcon,
  ArrowLeft,
  BarChart3,
  UserCheck,
  X,
  ChevronDown,
  TrendingUp,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useActivityStore } from '@/store/useActivityStore';
import { StatusBadge } from '@/components/StatusBadge';
import { exportToCSV } from '@/utils/export';
import { registrationList } from '@/data/users';
import type { FormField, Registration } from '@/types';
import { formatDateTime, formatDate } from '@/utils/date';

const RegistrationManagement: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getActivityById } = useActivityStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'list' | 'waitlist' | 'form' | 'signin'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddFieldModal, setShowAddFieldModal] = useState(false);
  const [newField, setNewField] = useState<Partial<FormField>>({
    label: '',
    type: 'text',
    required: false,
  });
  const [formFields, setFormFields] = useState<FormField[]>([
    { id: 'f1', label: '姓名', type: 'text', required: true, sort: 1 },
    { id: 'f2', label: '学号', type: 'text', required: true, sort: 2 },
    { id: 'f3', label: '学院', type: 'select', required: true, options: ['计算机学院', '电子信息学院', '经济管理学院'], sort: 3 },
    { id: 'f4', label: '联系电话', type: 'phone', required: false, sort: 4 },
  ]);

  const activity = useMemo(() => {
    if (!id) return null;
    return getActivityById(id);
  }, [id, getActivityById]);

  const registrations = useMemo(() => {
    let filtered = [...registrationList];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.userName.toLowerCase().includes(query) ||
          r.userStudentId.toLowerCase().includes(query) ||
          r.userDepartment.toLowerCase().includes(query)
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter((r) => r.status === statusFilter);
    }
    
    return filtered;
  }, [searchQuery, statusFilter]);

  const trendData = [
    { date: '6/1', count: 12 },
    { date: '6/2', count: 28 },
    { date: '6/3', count: 45 },
    { date: '6/4', count: 58 },
    { date: '6/5', count: 72 },
    { date: '6/6', count: 81 },
    { date: '6/7', count: 87 },
  ];

  const stats = [
    { label: '总报名', value: registrationList.length, icon: Users, color: 'from-blue-500 to-blue-400', bgColor: 'bg-blue-50' },
    { label: '已通过', value: registrationList.filter(r => r.status === 'approved').length, icon: CheckCircle, color: 'from-green-500 to-green-400', bgColor: 'bg-green-50' },
    { label: '待审核', value: registrationList.filter(r => r.status === 'pending').length, icon: ClockIcon, color: 'from-yellow-500 to-yellow-400', bgColor: 'bg-yellow-50' },
    { label: '已签到', value: registrationList.filter(r => r.status === 'signed_in').length, icon: UserCheck, color: 'from-teal-500 to-teal-400', bgColor: 'bg-teal-50' },
  ];

  const waitlist = registrationList.filter(r => r.status === 'waitlist');

  const handleAddField = () => {
    if (!newField.label) return;
    const field: FormField = {
      id: `f_${Date.now()}`,
      label: newField.label || '',
      type: newField.type as any || 'text',
      required: newField.required || false,
      options: newField.type === 'select' ? ['选项1', '选项2', '选项3'] : undefined,
      sort: formFields.length + 1,
    };
    setFormFields([...formFields, field]);
    setNewField({ label: '', type: 'text', required: false });
    setShowAddFieldModal(false);
  };

  const handleDeleteField = (fieldId: string) => {
    setFormFields(formFields.filter(f => f.id !== fieldId));
  };

  const handleExport = () => {
    exportToCSV(registrations, `报名名单_${activity?.title || '活动'}`);
  };

  const handleApprove = (id: string) => {
    console.log('Approve:', id);
  };

  const handleReject = (id: string) => {
    console.log('Reject:', id);
  };

  const tabs = [
    { key: 'overview', label: '数据概览', icon: BarChart3 },
    { key: 'list', label: '报名名单', icon: ListChecks },
    { key: 'waitlist', label: '候补队列', icon: Clock },
    { key: 'form', label: '表单配置', icon: FileText },
    { key: 'signin', label: '签到管理', icon: QrCode },
  ];

  if (!activity) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-2">活动不存在</h2>
          <Link to="/" className="text-orange-500 hover:underline">返回首页</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          to={`/activity/${activity.id}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回活动详情
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-start gap-4">
            <img
              src={activity.cover}
              alt={activity.title}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-800 mb-1">{activity.title}</h1>
              <p className="text-sm text-gray-500">{formatDateTime(activity.startTime)}</p>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2">
              <Settings className="w-4 h-4" />
              活动设置
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors relative ${
                    isActive ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="bg-white rounded-xl border border-gray-100 p-5">
                        <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center mb-3`}>
                          <Icon className={`w-5 h-5 text-gray-600`} />
                        </div>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                    报名趋势
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                        <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#999" />
                        <YAxis tick={{ fontSize: 12 }} stroke="#999" />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="count"
                          stroke="#FF6B35"
                          strokeWidth={2}
                          fill="url(#colorCount)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="font-bold text-gray-800 mb-3">未签到名单</h3>
                    <div className="space-y-2">
                      {registrationList.filter(r => r.status === 'approved').slice(0, 5).map((reg) => (
                        <div key={reg.id} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                          <img src={reg.userAvatar} alt="" className="w-8 h-8 rounded-full" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">{reg.userName}</p>
                            <p className="text-xs text-gray-500">{reg.userStudentId}</p>
                          </div>
                          <span className="text-xs text-orange-500 bg-orange-50 px-2 py-1 rounded-full">待签到</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="font-bold text-gray-800 mb-3">快速操作</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setActiveTab('list')}
                        className="p-4 bg-white rounded-xl text-left hover:bg-gray-50 transition-colors"
                      >
                        <Users className="w-5 h-5 text-blue-500 mb-2" />
                        <p className="text-sm font-medium text-gray-800">查看名单</p>
                      </button>
                      <button
                        onClick={handleExport}
                        className="p-4 bg-white rounded-xl text-left hover:bg-gray-50 transition-colors"
                      >
                        <Download className="w-5 h-5 text-green-500 mb-2" />
                        <p className="text-sm font-medium text-gray-800">导出名单</p>
                      </button>
                      <button
                        onClick={() => setActiveTab('form')}
                        className="p-4 bg-white rounded-xl text-left hover:bg-gray-50 transition-colors"
                      >
                        <FileText className="w-5 h-5 text-purple-500 mb-2" />
                        <p className="text-sm font-medium text-gray-800">表单设置</p>
                      </button>
                      <button
                        onClick={() => setActiveTab('signin')}
                        className="p-4 bg-white rounded-xl text-left hover:bg-gray-50 transition-colors"
                      >
                        <QrCode className="w-5 h-5 text-teal-500 mb-2" />
                        <p className="text-sm font-medium text-gray-800">签到管理</p>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'list' && (
              <div>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜索姓名、学号..."
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-400"
                    />
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30"
                    >
                      <option value="all">全部状态</option>
                      <option value="approved">已通过</option>
                      <option value="pending">待审核</option>
                      <option value="rejected">已拒绝</option>
                      <option value="waitlist">候补</option>
                      <option value="signed_in">已签到</option>
                    </select>
                    <button
                      onClick={handleExport}
                      className="px-4 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      导出
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto -mx-6 px-6">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">姓名</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">学号</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">学院</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">状态</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">报名时间</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {registrations.map((reg) => (
                        <tr key={reg.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img src={reg.userAvatar} alt="" className="w-8 h-8 rounded-full" />
                              <span className="text-sm font-medium text-gray-800">{reg.userName}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{reg.userStudentId}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{reg.userDepartment}</td>
                          <td className="py-3 px-4">
                            <StatusBadge status={reg.status} size="sm" />
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {formatDate(reg.createdAt)}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              {reg.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleApprove(reg.id)}
                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleReject(reg.id)}
                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {registrations.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-5xl mb-3">📋</div>
                    <p className="text-gray-500">暂无报名数据</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'waitlist' && (
              <div>
                <div className="bg-orange-50 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-orange-800">候补队列说明</p>
                    <p className="text-sm text-orange-600 mt-1">
                      当有已报名用户取消报名时，候补队列中的用户将按顺序自动递补。
                      当前候补人数：{waitlist.length} 人
                    </p>
                  </div>
                </div>

                {waitlist.length > 0 ? (
                  <div className="space-y-3">
                    {waitlist.map((reg, index) => (
                      <div
                        key={reg.id}
                        className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl"
                      >
                        <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <img src={reg.userAvatar} alt="" className="w-10 h-10 rounded-full" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{reg.userName}</p>
                          <p className="text-sm text-gray-500">{reg.userStudentId}</p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {formatDate(reg.createdAt)} 加入候补
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-5xl mb-3">⏳</div>
                    <p className="text-gray-500">暂无候补人员</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'form' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-800">报名表字段</h3>
                  <button
                    onClick={() => setShowAddFieldModal(true)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-medium hover:bg-orange-600 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    添加字段
                  </button>
                </div>

                <div className="space-y-3">
                  {formFields.map((field) => (
                    <div
                      key={field.id}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl group"
                    >
                      <GripVertical className="w-5 h-5 text-gray-300 cursor-move" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{field.label}</p>
                        <p className="text-sm text-gray-500">
                          {field.type === 'text' && '文本输入'}
                          {field.type === 'number' && '数字输入'}
                          {field.type === 'email' && '邮箱输入'}
                          {field.type === 'phone' && '电话输入'}
                          {field.type === 'select' && '下拉选择'}
                          {field.type === 'textarea' && '多行文本'}
                          {field.type === 'checkbox' && '复选框'}
                          {field.required && (
                            <span className="text-orange-500 ml-2">* 必填</span>
                          )}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteField(field.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h4 className="font-medium text-gray-700 mb-4">表单预览</h4>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow-sm">
                      <h5 className="font-bold text-gray-800 mb-4">活动报名</h5>
                      <div className="space-y-4">
                        {formFields.map((field) => (
                          <div key={field.id}>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              {field.label}
                              {field.required && <span className="text-red-500 ml-0.5">*</span>}
                            </label>
                            {field.type === 'textarea' ? (
                              <textarea
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                rows={3}
                                disabled
                                placeholder="请输入..."
                              />
                            ) : field.type === 'select' ? (
                              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" disabled>
                                <option>请选择</option>
                                {field.options?.map((opt) => (
                                  <option key={opt}>{opt}</option>
                                ))}
                              </select>
                            ) : field.type === 'checkbox' ? (
                              <label className="flex items-center gap-2">
                                <input type="checkbox" className="rounded" disabled />
                                <span className="text-sm text-gray-600">我已阅读并同意</span>
                              </label>
                            ) : (
                              <input
                                type={field.type}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                disabled
                                placeholder="请输入..."
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'signin' && (
              <div className="max-w-2xl mx-auto">
                <div className="text-center">
                  <h3 className="font-bold text-gray-800 mb-2">活动签到二维码</h3>
                  <p className="text-sm text-gray-500 mb-8">
                    让学生扫描二维码完成签到，或在名单中手动签到
                  </p>

                  <div className="inline-block p-6 bg-white rounded-3xl shadow-xl border-4 border-orange-100 mb-8">
                    <div className="w-48 h-48 bg-gray-100 rounded-xl flex items-center justify-center">
                      <QrCode className="w-32 h-32 text-gray-800" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-2xl font-bold text-gray-800">
                        {registrationList.filter(r => r.status === 'signed_in').length}
                      </p>
                      <p className="text-sm text-gray-500">已签到</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-2xl font-bold text-orange-500">
                        {registrationList.filter(r => r.status === 'approved').length - registrationList.filter(r => r.status === 'signed_in').length}
                      </p>
                      <p className="text-sm text-gray-500">待签到</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-2xl font-bold text-teal-500">
                        {activity.capacity}
                      </p>
                      <p className="text-sm text-gray-500">总名额</p>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4">
                    <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2">
                      <Download className="w-5 h-5" />
                      下载签到码
                    </button>
                    <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      查看签到名单
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddFieldModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAddFieldModal(false)}
          />
          <div className="relative bg-white rounded-3xl p-6 max-w-md w-full mx-4">
            <button
              onClick={() => setShowAddFieldModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-xl"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            
            <h3 className="text-xl font-bold text-gray-800 mb-6">添加字段</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  字段名称 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newField.label}
                  onChange={(e) => setNewField({ ...newField, label: e.target.value })}
                  placeholder="例如：联系电话"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  字段类型
                </label>
                <select
                  value={newField.type}
                  onChange={(e) => setNewField({ ...newField, type: e.target.value as FormField['type'] })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30"
                >
                  <option value="text">文本输入</option>
                  <option value="number">数字输入</option>
                  <option value="email">邮箱输入</option>
                  <option value="phone">电话输入</option>
                  <option value="select">下拉选择</option>
                  <option value="textarea">多行文本</option>
                  <option value="checkbox">复选框</option>
                </select>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newField.required}
                  onChange={(e) => setNewField({ ...newField, required: e.target.checked })}
                  className="rounded text-orange-500 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">设为必填项</span>
              </label>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowAddFieldModal(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddField}
                className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistrationManagement;
