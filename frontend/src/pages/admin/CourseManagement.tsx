import React, { useState } from 'react';
import { Table, Card, Input, Button, Select, DatePicker, Popconfirm, message, Modal, Form, Upload, Switch } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, UploadOutlined } from '@ant-design/icons';
import { Course } from '../../types';
import './CourseManagement.css';

const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

const CourseManagement: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Mock data
  const courses: Course[] = [
    { id: 1, title: 'React进阶', category: '前端', teacher: '张老师', price: 99, status: 'published', createTime: '2023-01-01' },
    { id: 2, title: 'TypeScript基础', category: '前端', teacher: '李老师', price: 69, status: 'published', createTime: '2023-01-02' },
    { id: 3, title: 'Node.js实战', category: '后端', teacher: '王老师', price: 129, status: 'draft', createTime: '2023-01-03' },
    { id: 4, title: 'Vue3开发', category: '前端', teacher: '赵老师', price: 89, status: 'published', createTime: '2023-01-04' },
    { id: 5, title: 'Java核心技术', category: '后端', teacher: '钱老师', price: 159, status: 'published', createTime: '2023-01-05' },
  ];

  const categories = ['前端', '后端', '移动开发', '人工智能', '大数据', '云计算'];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '课程名称',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: '教师',
      dataIndex: 'teacher',
      key: 'teacher',
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `¥${price}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          published: { text: '已发布', color: 'green' },
          draft: { text: '草稿', color: 'orange' },
        };
        return <span style={{ color: statusMap[status]?.color }}>{statusMap[status]?.text}</span>;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record: Course) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个课程吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const handleSearch = () => {
    message.info('搜索功能待实现');
  };

  const handleAdd = () => {
    setEditingCourse(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    form.setFieldsValue(course);
    setIsModalVisible(true);
  };

  const handleView = (course: Course) => {
    setEditingCourse(course);
    setIsViewModalVisible(true);
  };

  const handleDelete = (id: number) => {
    message.success(`删除课程 ${id} 成功`);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        message.success(editingCourse ? '课程编辑成功' : '课程添加成功');
        setIsModalVisible(false);
      })
      .catch(errorInfo => {
        console.log('表单验证失败:', errorInfo);
      });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setIsViewModalVisible(false);
  };

  return (
    <div className="course-management">
      <h1>课程管理</h1>
      
      {/* 搜索和筛选 */}
      <Card className="search-card">
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder="课程名称/教师"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <label>分类：</label>
            <Select
              style={{ width: 120 }}
              placeholder="全部"
              value={category}
              onChange={setCategory}
            >
              <Option value="">全部</Option>
              {categories.map(cat => (
                <Option key={cat} value={cat}>{cat}</Option>
              ))}
            </Select>
          </div>
          
          <div className="form-item">
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
            <Button style={{ marginLeft: 12 }} onClick={handleAdd} icon={<PlusOutlined />}>
              新增课程
            </Button>
          </div>
        </div>
      </Card>

      {/* 课程列表 */}
      <Card className="table-card" style={{ marginTop: 16 }}>
        <Table
          dataSource={courses}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>

      {/* 新增/编辑课程弹窗 */}
      <Modal
        title={editingCourse ? '编辑课程' : '新增课程'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="课程名称"
            rules={[{ required: true, message: '请输入课程名称' }]}
          >
            <Input placeholder="请输入课程名称" />
          </Form.Item>
          
          <Form.Item
            name="category"
            label="分类"
            rules={[{ required: true, message: '请选择分类' }]}
          >
            <Select placeholder="请选择分类">
              {categories.map(cat => (
                <Option key={cat} value={cat}>{cat}</Option>
              ))}
            </Select>
          </Form.Item>
          
          <Form.Item
            name="teacher"
            label="教师"
            rules={[{ required: true, message: '请输入教师姓名' }]}
          >
            <Input placeholder="请输入教师姓名" />
          </Form.Item>
          
          <Form.Item
            name="price"
            label="价格"
            rules={[{ required: true, message: '请输入价格' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入价格"
              formatter={value => `¥${value}`}
              parser={value => value?.replace(/¥/g, '') || ''}
            />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="课程描述"
          >
            <TextArea rows={4} placeholder="请输入课程描述" />
          </Form.Item>
          
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="published">已发布</Option>
              <Option value="draft">草稿</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="coverImage"
            label="封面图片"
          >
            <Upload
              name="coverImage"
              listType="picture"
              action="/api/upload"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>
                上传封面图片
              </Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>

      {/* 查看课程弹窗 */}
      <Modal
        title="查看课程"
        visible={isViewModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={800}
      >
        {editingCourse && (
          <div className="view-form">
            <div className="view-item">
              <label>课程名称：</label>
              <span>{editingCourse.title}</span>
            </div>
            <div className="view-item">
              <label>分类：</label>
              <span>{editingCourse.category}</span>
            </div>
            <div className="view-item">
              <label>教师：</label>
              <span>{editingCourse.teacher}</span>
            </div>
            <div className="view-item">
              <label>价格：</label>
              <span>¥{editingCourse.price}</span>
            </div>
            <div className="view-item">
              <label>状态：</label>
              <span style={{ color: editingCourse.status === 'published' ? 'green' : 'orange' }}>
                {editingCourse.status === 'published' ? '已发布' : '草稿'}
              </span>
            </div>
            <div className="view-item">
              <label>创建时间：</label>
              <span>{editingCourse.createTime}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CourseManagement;