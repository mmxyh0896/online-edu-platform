import React, { useState } from 'react';
import { Card, Input, Button, Select, DatePicker, Table, Tag, Progress, Statistic, Row, Col, message } from 'antd';
import { SearchOutlined, ExportOutlined } from '@ant-design/icons';
import './ProgressTracking.css';

const { Option } = Select;
const { RangePicker } = DatePicker;

const ProgressTracking: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [course, setCourse] = useState('');
  const [dateRange, setDateRange] = useState<any[]>([]);

  // Mock data
  const progressData = [
    { id: 1, username: 'zhangsan', courseName: 'React进阶', progress: 85, completedLessons: 17, totalLessons: 20, lastLearnTime: '2023-01-15 14:30', learningDays: 10 },
    { id: 2, username: 'lisi', courseName: 'TypeScript基础', progress: 65, completedLessons: 13, totalLessons: 20, lastLearnTime: '2023-01-15 10:20', learningDays: 7 },
    { id: 3, username: 'wangwu', courseName: 'Node.js实战', progress: 92, completedLessons: 23, totalLessons: 25, lastLearnTime: '2023-01-15 16:45', learningDays: 15 },
    { id: 4, username: 'zhaoliu', courseName: 'Vue3开发', progress: 78, completedLessons: 19, totalLessons: 25, lastLearnTime: '2023-01-15 09:15', learningDays: 12 },
    { id: 5, username: 'qianqi', courseName: 'Java核心技术', progress: 45, completedLessons: 9, totalLessons: 20, lastLearnTime: '2023-01-15 13:20', learningDays: 5 },
  ];

  const courses = [
    { id: 1, name: 'React进阶' },
    { id: 2, name: 'TypeScript基础' },
    { id: 3, name: 'Node.js实战' },
    { id: 4, name: 'Vue3开发' },
    { id: 5, name: 'Java核心技术' },
  ];

  const columns = [
    {
      title: '用户',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '课程',
      dataIndex: 'courseName',
      key: 'courseName',
    },
    {
      title: '学习进度',
      key: 'progress',
      render: (_, record: any) => (
        <>
          <Progress percent={record.progress} strokeColor="#1890ff" size="small" />
          <span style={{ marginLeft: 8 }}>{record.progress}%</span>
        </>
      ),
    },
    {
      title: '已完成课时',
      key: 'completedLessons',
      render: (_, record: any) => `${record.completedLessons}/${record.totalLessons}`,
    },
    {
      title: '学习天数',
      dataIndex: 'learningDays',
      key: 'learningDays',
    },
    {
      title: '最后学习时间',
      dataIndex: 'lastLearnTime',
      key: 'lastLearnTime',
    },
    {
      title: '状态',
      key: 'status',
      render: (_, record: any) => {
        let status = '进行中';
        let color = 'blue';
        if (record.progress === 100) {
          status = '已完成';
          color = 'green';
        } else if (record.progress < 30) {
          status = '刚刚开始';
          color = 'orange';
        }
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  // 统计数据
  const statistics = [
    { title: '总学习人数', value: 12345, icon: <UserOutlined />, color: '#1890ff' },
    { title: '总学习课程数', value: 567, icon: <BookOutlined />, color: '#52c41a' },
    { title: '总学习时长', value: '123456h', icon: <ClockCircleOutlined />, color: '#faad14' },
    { title: '平均完成率', value: '78%', icon: <PieChartOutlined />, color: '#f5222d' },
  ];

  const handleSearch = () => {
    message.info('搜索功能待实现');
  };

  const handleExport = () => {
    message.info('导出功能待实现');
  };

  return (
    <div className="progress-tracking">
      <h1>进度跟踪</h1>
      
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

      {/* 搜索和筛选 */}
      <Card className="search-card" style={{ marginTop: 16 }}>
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder="用户名/课程名称"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <label>课程：</label>
            <Select
              style={{ width: 180 }}
              placeholder="全部"
              value={course}
              onChange={setCourse}
            >
              <Option value="">全部</Option>
              {courses.map(course => (
                <Option key={course.id} value={course.id}>{course.name}</Option>
              ))}
            </Select>
          </div>
          
          <div className="form-item">
            <label>时间范围：</label>
            <RangePicker
              value={dateRange}
              onChange={setDateRange}
            />
          </div>
          
          <div className="form-item">
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
            <Button style={{ marginLeft: 12 }} icon={<ExportOutlined />} onClick={handleExport}>
              导出数据
            </Button>
          </div>
        </div>
      </Card>

      {/* 进度列表 */}
      <Card className="table-card" style={{ marginTop: 16 }}>
        <Table
          dataSource={progressData}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>
    </div>
  );
};

// 图标需要从 antd 导入
import { UserOutlined, BookOutlined, ClockCircleOutlined, PieChartOutlined } from '@ant-design/icons';

export default ProgressTracking;