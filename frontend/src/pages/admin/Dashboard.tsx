import React from 'react';
import { Card, Row, Col, Statistic, Progress, List, Tag, Button } from 'antd';
import { UserOutlined, BookOutlined, TeamOutlined, LineChartOutlined } from '@ant-design/icons';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const statistics = [
    { title: '总用户数', value: 12345, icon: <UserOutlined />, color: '#1890ff' },
    { title: '课程总数', value: 567, icon: <BookOutlined />, color: '#52c41a' },
    { title: '教师总数', value: 89, icon: <TeamOutlined />, color: '#faad14' },
    { title: '学习时长', value: '123456h', icon: <LineChartOutlined />, color: '#f5222d' },
  ];

  const recentActivities = [
    { id: 1, user: '张三', action: '注册了账号', time: '刚刚' },
    { id: 2, user: '李四', action: '购买了课程《React进阶》', time: '5分钟前' },
    { id: 3, user: '王五', action: '完成了课程《TypeScript基础》', time: '1小时前' },
    { id: 4, user: '赵六', action: '发布了评论', time: '2小时前' },
    { id: 5, user: '钱七', action: '上传了新课程', time: '5小时前' },
  ];

  const courseProgress = [
    { name: 'React进阶', progress: 85 },
    { name: 'TypeScript基础', progress: 65 },
    { name: 'Node.js实战', progress: 92 },
    { name: 'Vue3开发', progress: 78 },
  ];

  return (
    <div className="dashboard">
      <h1>管理仪表盘</h1>
      
      {/* 统计卡片 */}
      <Row gutter={[16, 16]}>
        {statistics.map((stat, index) => (
          <Col span={6} key={index}>
            <Card className="stat-card">
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 核心数据 */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={12}>
          <Card title="课程学习进度" className="chart-card">
            {courseProgress.map((course, index) => (
              <div key={index} className="progress-item">
                <div className="progress-header">
                  <span>{course.name}</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress percent={course.progress} strokeColor="#1890ff" />
              </div>
            ))}
          </Card>
        </Col>
        
        <Col span={12}>
          <Card title="最近活动" className="activity-card">
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <span>
                        <Tag color="blue">{item.user}</Tag>
                        <span style={{ marginLeft: 8 }}>{item.action}</span>
                      </span>
                    }
                    description={item.time}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* 操作按钮 */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="快速操作" className="action-card">
            <Row gutter={[16, 16]}>
              <Col span={6}>
                <Button type="primary" block size="large">
                  新增用户
                </Button>
              </Col>
              <Col span={6}>
                <Button type="primary" block size="large">
                  新增课程
                </Button>
              </Col>
              <Col span={6}>
                <Button type="primary" block size="large">
                  新增教师
                </Button>
              </Col>
              <Col span={6}>
                <Button type="primary" block size="large">
                  查看报表
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;