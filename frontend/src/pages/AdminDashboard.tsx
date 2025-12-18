import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { DashboardOutlined, UserOutlined, BookOutlined, TeamOutlined, FileTextOutlined, LineChartOutlined, MessageOutlined, SettingOutlined } from '@ant-design/icons';
import Dashboard from './admin/Dashboard';
import UserManagement from './admin/UserManagement';
import CourseManagement from './admin/CourseManagement';
import TeacherManagement from './admin/TeacherManagement';
import ContentManagement from './admin/ContentManagement';
import ProgressTracking from './admin/ProgressTracking';
import InteractionManagement from './admin/InteractionManagement';
import SystemSettings from './admin/SystemSettings';
import './AdminDashboard.css';

const { Sider, Content } = Layout;

const AdminDashboard: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { key: '/admin/dashboard', icon: <DashboardOutlined />, label: '仪表盘' },
    { key: '/admin/users', icon: <UserOutlined />, label: '用户管理' },
    { key: '/admin/courses', icon: <BookOutlined />, label: '课程管理' },
    { key: '/admin/teachers', icon: <TeamOutlined />, label: '教师管理' },
    { key: '/admin/content', icon: <FileTextOutlined />, label: '内容管理' },
    { key: '/admin/progress', icon: <LineChartOutlined />, label: '进度跟踪' },
    { key: '/admin/interaction', icon: <MessageOutlined />, label: '互动交流' },
    { key: '/admin/settings', icon: <SettingOutlined />, label: '系统设置' },
  ];

  return (
    <Layout className="admin-layout">
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={setCollapsed}
        className="admin-sider"
      >
        <div className="admin-logo">
          <h1>在线教育平台</h1>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems.map(item => ({
            key: item.key,
            icon: item.icon,
            label: <Link to={item.key}>{item.label}</Link>
          }))}
        />
      </Sider>
      <Layout>
        <Content className="admin-content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/courses" element={<CourseManagement />} />
            <Route path="/teachers" element={<TeacherManagement />} />
            <Route path="/content" element={<ContentManagement />} />
            <Route path="/progress" element={<ProgressTracking />} />
            <Route path="/interaction" element={<InteractionManagement />} />
            <Route path="/settings" element={<SystemSettings />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminDashboard;