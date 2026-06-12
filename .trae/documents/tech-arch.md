## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 应用"]
        B["路由管理 (React Router)"]
        C["状态管理 (Zustand)"]
        D["UI 组件库"]
        E["图表 & 二维码"]
    end
    
    subgraph "数据层"
        F["Mock 数据"]
        G["LocalStorage 持久化"]
        H["模拟 API 服务"]
    end
    
    subgraph "工具层"
        I["日期处理"]
        J["表单验证"]
        K["导出工具"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    C --> H
    H --> F
    H --> G
    D --> I
    D --> J
    E --> K
```

## 2. 技术选型说明

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **路由方案**：React Router DOM@6
- **图标库**：Lucide React
- **二维码生成**：qrcode.react
- **图表库**：Recharts
- **数据方案**：Mock 数据 + LocalStorage 模拟持久化

## 3. 路由定义

| 路由路径 | 页面名称 | 说明 |
|----------|----------|------|
| / | 首页 | 活动列表、日历视图、分类筛选 |
| /activity/:id | 活动详情页 | 活动信息、报名、签到、评价 |
| /club/:id | 社团主页 | 社团信息、成员、活动列表 |
| /management/:id | 报名管理页 | 活动报名管理（社团负责人） |
| /profile | 个人中心 | 个人信息、我的报名、收藏、关注 |
| /profile/registrations | 我的报名 | 报名记录列表 |
| /profile/favorites | 我的收藏 | 收藏的活动 |
| /profile/following | 我的关注 | 关注的社团 |
| /profile/points | 积分记录 | 积分明细 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    USER ||--o{ REGISTRATION : "报名"
    USER ||--o{ FAVORITE : "收藏"
    USER ||--o{ FOLLOW : "关注"
    USER ||--o{ REVIEW : "评价"
    USER ||--o{ POINT_RECORD : "获得"
    CLUB ||--o{ ACTIVITY : "发布"
    CLUB ||--o{ MEMBER : "有"
    ACTIVITY ||--o{ REGISTRATION : "有"
    ACTIVITY ||--o{ FORM_FIELD : "有"
    ACTIVITY ||--o{ WAITLIST : "有"
    ACTIVITY ||--o{ PHOTO : "有"
    ACTIVITY ||--o{ REVIEW : "有"
    
    USER {
        string id PK
        string studentId
        string name
        string avatar
        string department
        string major
        int points
        string level
    }
    
    CLUB {
        string id PK
        string name
        string logo
        string cover
        string description
        string category
        int memberCount
        boolean isFollowed
    }
    
    MEMBER {
        string id PK
        string clubId FK
        string userId FK
        string role
        date joinDate
    }
    
    ACTIVITY {
        string id PK
        string clubId FK
        string title
        string cover
        string description
        datetime startTime
        datetime endTime
        string location
        string category
        int capacity
        int registeredCount
        int waitlistCount
        boolean hasSignIn
        string status
    }
    
    FORM_FIELD {
        string id PK
        string activityId FK
        string label
        string type
        boolean required
        string options
        int sort
    }
    
    REGISTRATION {
        string id PK
        string activityId FK
        string userId FK
        string status
        datetime signInTime
        json formData
        datetime createdAt
    }
    
    WAITLIST {
        string id PK
        string activityId FK
        string userId FK
        int position
        datetime createdAt
    }
    
    FAVORITE {
        string id PK
        string userId FK
        string activityId FK
        datetime createdAt
    }
    
    FOLLOW {
        string id PK
        string userId FK
        string clubId FK
        datetime createdAt
    }
    
    PHOTO {
        string id PK
        string activityId FK
        string url
        string caption
        datetime createdAt
    }
    
    REVIEW {
        string id PK
        string activityId FK
        string userId FK
        int rating
        string content
        datetime createdAt
    }
    
    POINT_RECORD {
        string id PK
        string userId FK
        int points
        string reason
        string activityId
        datetime createdAt
    }
```

### 4.2 核心数据类型定义

```typescript
// 用户类型
interface User {
  id: string;
  studentId: string;
  name: string;
  avatar: string;
  department: string;
  major: string;
  phone: string;
  points: number;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
}

// 社团类型
interface Club {
  id: string;
  name: string;
  logo: string;
  cover: string;
  description: string;
  category: string;
  memberCount: number;
  isFollowed: boolean;
  members: ClubMember[];
}

interface ClubMember {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  role: 'president' | 'vice' | 'member';
  joinDate: string;
}

// 活动类型
interface Activity {
  id: string;
  clubId: string;
  clubName: string;
  clubLogo: string;
  title: string;
  cover: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  category: string;
  tags: string[];
  capacity: number;
  registeredCount: number;
  waitlistCount: number;
  hasSignIn: boolean;
  status: 'upcoming' | 'ongoing' | 'ended' | 'cancelled';
  isFavorite: boolean;
  isRegistered: boolean;
  registrationStatus?: 'registered' | 'waitlist' | 'cancelled';
  formFields: FormField[];
}

// 表单字段类型
interface FormField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'phone' | 'select' | 'textarea' | 'checkbox';
  required: boolean;
  options?: string[];
  sort: number;
}

// 报名记录类型
interface Registration {
  id: string;
  activityId: string;
  activityTitle: string;
  activityCover: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userStudentId: string;
  userDepartment: string;
  status: 'pending' | 'approved' | 'rejected' | 'waitlist' | 'cancelled' | 'signed_in';
  signInTime?: string;
  formData: Record<string, any>;
  createdAt: string;
}

// 积分记录类型
interface PointRecord {
  id: string;
  userId: string;
  points: number;
  reason: string;
  activityId?: string;
  activityTitle?: string;
  createdAt: string;
}

// 评价类型
interface Review {
  id: string;
  activityId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  content: string;
  createdAt: string;
}

// 照片类型
interface ActivityPhoto {
  id: string;
  activityId: string;
  url: string;
  caption: string;
  createdAt: string;
}
```

## 5. 项目结构

```
src/
├── components/          # 公共组件
│   ├── layout/         # 布局组件
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│   ├── ActivityCard.tsx    # 活动卡片
│   ├── ClubCard.tsx        # 社团卡片
│   ├── Calendar.tsx        # 日历组件
│   ├── QRCodeModal.tsx     # 二维码弹窗
│   ├── StarRating.tsx      # 评分组件
│   ├── StatusBadge.tsx     # 状态标签
│   └── PhotoGallery.tsx    # 照片墙
├── pages/             # 页面组件
│   ├── Home/              # 首页
│   ├── ActivityDetail/    # 活动详情页
│   ├── ClubDetail/        # 社团主页
│   ├── Management/        # 报名管理页
│   └── Profile/           # 个人中心
├── store/             # 状态管理
│   ├── useUserStore.ts
│   ├── useActivityStore.ts
│   └── useClubStore.ts
├── data/              # Mock 数据
│   ├── activities.ts
│   ├── clubs.ts
│   └── users.ts
├── utils/             # 工具函数
│   ├── date.ts
│   ├── export.ts
│   └── storage.ts
├── types/             # TypeScript 类型
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 状态管理设计

### 6.1 用户状态
- 当前登录用户信息
- 收藏活动列表
- 关注社团列表
- 报名记录
- 积分记录

### 6.2 活动状态
- 活动列表
- 活动详情
- 分类筛选条件
- 搜索关键词
- 日历选中日期

### 6.3 社团状态
- 社团列表
- 社团详情
- 社团成员列表
- 社团活动列表

## 7. 关键技术方案

### 7.1 日历视图
- 使用原生日期对象实现，不依赖第三方日历库
- 支持月视图切换
- 日期格子显示活动数量标记
- 点击日期筛选当天活动

### 7.2 签到二维码
- 使用 qrcode.react 生成二维码
- 二维码内容包含活动ID和时间戳
- 活动开始前一定时间显示签到入口
- 模拟扫码签到流程

### 7.3 自定义报名表
- 支持多种字段类型：文本、数字、邮箱、电话、单选、多选、文本域
- 字段可拖拽排序
- 可设置是否必填
- 实时预览表单效果

### 7.4 候补排队机制
- 报名满员后自动进入候补队列
- 显示候补排名
- 有人取消时自动递补
- 递补时发送通知

### 7.5 导出功能
- 支持 CSV 格式导出
- 导出字段可选择
- 包含报名状态、表单数据
- 前端生成下载文件
