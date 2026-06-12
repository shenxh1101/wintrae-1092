import type { User, Registration, PointRecord, Review, ActivityPhoto } from '../types';

export const currentUser: User = {
  id: 'u0',
  studentId: '2023001001',
  name: '王小明',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  department: '计算机学院',
  major: '软件工程',
  phone: '13800138000',
  points: 1280,
  level: 'gold',
};

export const registrations: Registration[] = [
  {
    id: 'r1',
    activityId: 'a1',
    activityTitle: '2024校园编程马拉松大赛',
    activityCover: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=200&h=150&fit=crop',
    userId: 'u0',
    userName: '王小明',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    userStudentId: '2023001001',
    userDepartment: '计算机学院',
    status: 'approved',
    formData: { f1: '王小明', f2: '2023001001', f3: '计算机学院', f4: '13800138000' },
    createdAt: '2026-06-01T10:30:00',
  },
  {
    id: 'r2',
    activityId: 'a4',
    activityTitle: '关爱老人社区志愿服务',
    activityCover: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=200&h=150&fit=crop',
    userId: 'u0',
    userName: '王小明',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    userStudentId: '2023001001',
    userDepartment: '计算机学院',
    status: 'waitlist',
    waitlistPosition: 3,
    formData: { f1: '王小明', f2: '2023001001', f3: '计算机学院', f4: '13800138000' },
    createdAt: '2026-06-05T14:20:00',
  },
];

export const pointRecords: PointRecord[] = [
  { id: 'p1', userId: 'u0', points: 50, reason: '参与志愿服务活动', activityId: 'a4', activityTitle: '关爱老人社区志愿服务', createdAt: '2026-06-02T16:00:00' },
  { id: 'p2', userId: 'u0', points: 30, reason: '活动评价反馈', activityId: 'a5', activityTitle: '人工智能前沿技术讲座', createdAt: '2026-06-08T10:00:00' },
  { id: 'p3', userId: 'u0', points: 100, reason: '编程比赛获奖', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', createdAt: '2026-05-25T14:30:00' },
  { id: 'p4', userId: 'u0', points: 20, reason: '日常签到', createdAt: '2026-06-10T08:00:00' },
  { id: 'p5', userId: 'u0', points: 20, reason: '日常签到', createdAt: '2026-06-09T08:00:00' },
  { id: 'p6', userId: 'u0', points: 20, reason: '日常签到', createdAt: '2026-06-08T08:00:00' },
  { id: 'p7', userId: 'u0', points: 200, reason: '社团优秀成员', createdAt: '2026-05-30T10:00:00' },
  { id: 'p8', userId: 'u0', points: 40, reason: '参与讲座活动', activityId: 'a5', activityTitle: '人工智能前沿技术讲座', createdAt: '2026-06-10T16:00:00' },
];

export const reviews: Review[] = [
  {
    id: 'rv1',
    activityId: 'a5',
    userId: 'u10',
    userName: '吴敏',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    content: '讲座非常精彩，李教授讲得深入浅出，学到了很多AI前沿知识。希望以后多举办这样的活动！',
    createdAt: '2026-06-10T18:30:00',
  },
  {
    id: 'rv2',
    activityId: 'a5',
    userId: 'u11',
    userName: '郑浩',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 4,
    content: '内容很丰富，就是时间有点短，感觉意犹未尽。下次可以安排更长的时间。',
    createdAt: '2026-06-10T19:00:00',
  },
  {
    id: 'rv3',
    activityId: 'a5',
    userId: 'u12',
    userName: '孙悦',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    rating: 5,
    content: '作为一个文科生，本来担心听不懂，没想到讲得这么通俗易懂，大赞！',
    createdAt: '2026-06-11T09:15:00',
  },
];

export const activityPhotos: ActivityPhoto[] = [
  { id: 'ph1', activityId: 'a3', url: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400&h=300&fit=crop', caption: '精彩剧照1', createdAt: '2026-05-20T10:00:00' },
  { id: 'ph2', activityId: 'a3', url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&h=300&fit=crop', caption: '精彩剧照2', createdAt: '2026-05-20T10:05:00' },
  { id: 'ph3', activityId: 'a3', url: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=400&h=300&fit=crop', caption: '谢幕合影', createdAt: '2026-05-20T10:10:00' },
  { id: 'ph4', activityId: 'a3', url: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=400&h=300&fit=crop', caption: '舞台灯光', createdAt: '2026-05-20T10:15:00' },
  { id: 'ph5', activityId: 'a3', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop', caption: '观众席', createdAt: '2026-05-20T10:20:00' },
  { id: 'ph6', activityId: 'a3', url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop', caption: '幕后花絮', createdAt: '2026-05-20T10:25:00' },
];

export const registrationList: Registration[] = [
  { id: 'r1', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u1', userName: '张伟', userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', userStudentId: '2022001001', userDepartment: '计算机学院', status: 'approved', signInTime: '2026-06-20T09:05:00', formData: {}, createdAt: '2026-06-01T08:00:00' },
  { id: 'r2', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u2', userName: '李娜', userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop', userStudentId: '2022001002', userDepartment: '计算机学院', status: 'approved', signInTime: '2026-06-20T09:08:00', formData: {}, createdAt: '2026-06-01T08:05:00' },
  { id: 'r3', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u3', userName: '王强', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop', userStudentId: '2022001003', userDepartment: '电子信息学院', status: 'approved', formData: {}, createdAt: '2026-06-01T08:10:00' },
  { id: 'r4', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u4', userName: '刘芳', userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop', userStudentId: '2022001004', userDepartment: '经济管理学院', status: 'approved', formData: {}, createdAt: '2026-06-01T08:15:00' },
  { id: 'r5', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u5', userName: '陈明', userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop', userStudentId: '2022001005', userDepartment: '外国语学院', status: 'pending', formData: {}, createdAt: '2026-06-02T09:00:00' },
  { id: 'r6', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u6', userName: '杨丽', userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop', userStudentId: '2022001006', userDepartment: '艺术设计学院', status: 'waitlist', formData: {}, createdAt: '2026-06-03T10:00:00' },
  { id: 'r7', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u7', userName: '赵磊', userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop', userStudentId: '2022001007', userDepartment: '机械工程学院', status: 'cancelled', formData: {}, createdAt: '2026-06-04T11:00:00' },
  { id: 'r8', activityId: 'a1', activityTitle: '2024校园编程马拉松大赛', activityCover: '', userId: 'u8', userName: '黄婷', userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop', userStudentId: '2022001008', userDepartment: '计算机学院', status: 'approved', formData: {}, createdAt: '2026-06-05T12:00:00' },
];
