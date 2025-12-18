// 用户类型
export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
  role: 'student' | 'teacher' | 'admin';
  status: 'active' | 'inactive';
  createTime: string;
  // 其他用户属性
  avatar?: string;
  bio?: string;
  learningDays?: number;
  totalCourses?: number;
}

// 教师类型
export interface Teacher {
  id: number;
  name: string;
  subject: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  createTime: string;
  // 其他教师属性
  avatar?: string;
  bio?: string;
  totalCourses?: number;
  totalStudents?: number;
  rating?: number;
}

// 课程类型
export interface Course {
  id: number;
  title: string;
  category: string;
  teacher: string;
  price: number;
  status: 'published' | 'draft';
  createTime: string;
  // 其他课程属性
  description?: string;
  coverImage?: string;
  totalLessons?: number;
  totalStudents?: number;
  rating?: number;
  duration?: string;
}

// 章节类型
export interface Chapter {
  id: number;
  courseId: number;
  title: string;
  order: number;
  createTime: string;
  // 其他章节属性
  description?: string;
  totalLessons?: number;
}

// 课时类型
export interface Lesson {
  id: number;
  chapterId: number;
  title: string;
  order: number;
  duration: string;
  type: 'video' | 'document' | 'quiz';
  status: 'published' | 'draft';
  createTime: string;
  // 其他课时属性
  videoUrl?: string;
  documentUrl?: string;
  description?: string;
}

// 评论类型
export interface Comment {
  id: number;
  courseId: number;
  courseName: string;
  userId: number;
  username: string;
  content: string;
  rating: number;
  status: 'approved' | 'pending' | 'rejected';
  createTime: string;
  // 其他评论属性
  replyTo?: number;
  replies?: Comment[];
}

// 问答类型
export interface Question {
  id: number;
  courseId: number;
  courseName: string;
  userId: number;
  username: string;
  title: string;
  content: string;
  answer: string;
  status: 'answered' | 'pending';
  createTime: string;
  // 其他问答属性
  views?: number;
  likes?: number;
  replies?: number;
}

// 学习进度类型
export interface LearningProgress {
  id: number;
  userId: number;
  username: string;
  courseId: number;
  courseName: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastLearnTime: string;
  learningDays: number;
  // 其他进度属性
  startTime?: string;
  completedTime?: string;
  totalDuration?: string;
}

// 学习路径类型
export interface LearningPath {
  id: number;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  totalCourses: number;
  duration: string;
  status: 'published' | 'draft';
  createTime: string;
  // 其他路径属性
  coverImage?: string;
  courses?: Course[];
  enrolledStudents?: number;
}

// 订单类型
export interface Order {
  id: number;
  userId: number;
  username: string;
  courseId: number;
  courseName: string;
  amount: number;
  status: 'pending' | 'paid' | 'cancelled' | 'refunded';
  createTime: string;
  paidTime?: string;
  // 其他订单属性
  orderNo?: string;
  paymentMethod?: string;
}

// 消息类型
export interface Message {
  id: number;
  senderId: number;
  senderName: string;
  receiverId: number;
  receiverName: string;
  content: string;
  status: 'read' | 'unread';
  createTime: string;
  // 其他消息属性
  type?: 'system' | 'private' | 'group';
  relatedId?: number;
}

// 通知类型
export interface Notification {
  id: number;
  userId: number;
  title: string;
  content: string;
  type: 'course' | 'system' | 'activity';
  status: 'read' | 'unread';
  createTime: string;
  // 其他通知属性
  relatedId?: number;
  link?: string;
}

// 系统设置类型
export interface SystemSetting {
  id: number;
  key: string;
  value: string;
  description: string;
  category: string;
  createTime: string;
  updateTime: string;
}

// 统计数据类型
export interface Statistics {
  totalUsers: number;
  totalCourses: number;
  totalTeachers: number;
  totalLearningTime: string;
  activeUsers: number;
  newUsers: number;
  newCourses: number;
  courseCompletionRate: number;
  averageLearningTime: string;
}

// API响应类型
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  total?: number;
  page?: number;
  pageSize?: number;
}

// 分页请求参数类型
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
  status?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
}