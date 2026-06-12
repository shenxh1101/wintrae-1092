import type { Registration } from '../types';

export const exportToCSV = (registrations: Registration[], filename: string) => {
  const headers = ['序号', '姓名', '学号', '学院', '状态', '签到时间', '报名时间'];
  
  const statusMap: Record<string, string> = {
    approved: '已通过',
    pending: '待审核',
    rejected: '已拒绝',
    waitlist: '候补',
    cancelled: '已取消',
    signed_in: '已签到',
  };
  
  const rows = registrations.map((reg, index) => [
    index + 1,
    reg.userName,
    reg.userStudentId,
    reg.userDepartment,
    statusMap[reg.status] || reg.status,
    reg.signInTime || '-',
    reg.createdAt,
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');
  
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
