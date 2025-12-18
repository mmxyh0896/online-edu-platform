import React, { useState } from 'react';
import { Table, Card, Input, Button, Select, Popconfirm, message, Modal, Form, Upload, Tree } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, UploadOutlined } from '@ant-design/icons';
import './ContentManagement.css';

const { Option } = Select;
const { TextArea } = Input;

const ContentManagement: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [course, setCourse] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // Mock data
  const contents = [
    { id: 1, courseId: 1, courseName: 'React进阶', title: '第一章：React基础回顾', type: 'chapter', parentId: 0, status: 'published', createTime: '2023-01-01' },
    { id: 2, courseId: 1, courseName: 'React进阶', title: '1.1 JSX语法', type: 'lesson', parentId: 1, status: 'published', createTime: '2023-01-01' },
    { id: 3, courseId: 1, courseName: 'React进阶', title: '1.2 组件生命周期', type: 'lesson', parentId: 1, status: 'published', createTime: '2023-01-01' },
    { id: 4, courseId: 1, courseName: 'React进阶', title: '第二章：React Hooks', type: 'chapter', parentId: 0, status: 'draft', createTime: '2023-01-02' },
    { id: 5, courseId: 2, courseName: 'TypeScript基础', title: '第一章：TypeScript入门', type: 'chapter', parentId: 0, status: 'published', createTime: '2023-01-03' },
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
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '所属课程',
      dataIndex: 'courseName',
      key: 'courseName',
    },
    {
      title: '内容标题',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap: Record<string, string> = {
          chapter: '章节',
          lesson: '课时',
        };
        return typeMap[type] || type;
      },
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
      render: (_, record: any) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个内容吗？"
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

  const treeData = [
    {
      title: 'React进阶',
      key: 'course-1',
      children: [
        {
          title: '第一章：React基础回顾',
          key: 'chapter-1',
          children: [
            { title: '1.1 JSX语法', key: 'lesson-1' },
            { title: '1.2 组件生命周期', key: 'lesson-2' },
          ],
        },
        {
          title: '第二章：React Hooks',
          key: 'chapter-2',
          children: [],
        },
      ],
    },
    {
      title: 'TypeScript基础',
      key: 'course-2',
      children: [
        {
          title: '第一章：TypeScript入门',
          key: 'chapter-3',
          children: [],
        },
      ],
    },
  ];

  const handleSearch = () => {
    message.info('搜索功能待实现');
  };

  const handleAdd = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: any) => {
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleView = (record: any) => {
    message.info(`查看内容 ${record.id}`);
  };

  const handleDelete = (id: number) => {
    message.success(`删除内容 ${id} 成功`);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        message.success('内容添加成功');
        setIsModalVisible(false);
      })
      .catch(errorInfo => {
        console.log('表单验证失败:', errorInfo);
      });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <div className="content-management">
      <h1>内容管理</h1>
      
      {/* 搜索和筛选 */}
      <Card className="search-card">
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder="内容标题"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <label>所属课程：</label>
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
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
            <Button style={{ marginLeft: 12 }} onClick={handleAdd} icon={<PlusOutlined />}>
              新增内容
            </Button>
          </div>
        </div>
      </Card>

      <div className="content-layout">
        {/* 内容树 */}
        <Card className="tree-card" style={{ width: 300, marginRight: 16 }}>
          <h3>课程内容结构</h3>
          <Tree
            defaultExpandAll
            treeData={treeData}
            onSelect={(selectedKeys) => {
              message.info(`选择了内容 ${selectedKeys}`);
            }}
          />
        </Card>

        {/* 内容列表 */}
        <Card className="table-card" style={{ flex: 1 }}>
          <Table
            dataSource={contents}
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

      {/* 新增/编辑内容弹窗 */}
      <Modal
        title="新增内容"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="courseId"
            label="所属课程"
            rules={[{ required: true, message: '请选择所属课程' }]}
          >
            <Select placeholder="请选择所属课程">
              {courses.map(course => (
                <Option key={course.id} value={course.id}>{course.name}</Option>
              ))}
            </Select>
          </Form.Item>
          
          <Form.Item
            name="type"
            label="内容类型"
            rules={[{ required: true, message: '请选择内容类型' }]}
          >
            <Select placeholder="请选择内容类型">
              <Option value="chapter">章节</Option>
              <Option value="lesson">课时</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="title"
            label="内容标题"
            rules={[{ required: true, message: '请输入内容标题' }]}
          >
            <Input placeholder="请输入内容标题" />
          </Form.Item>
          
          <Form.Item
            name="parentId"
            label="父级内容"
          >
            <Select placeholder="请选择父级内容">
              <Option value="0">无父级</Option>
              <Option value="1">第一章：React基础回顾</Option>
              <Option value="2">第二章：React Hooks</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="content"
            label="内容"
          >
            <TextArea rows={6} placeholder="请输入内容" />
          </Form.Item>
          
          <Form.Item
            name="video"
            label="视频"
          >
            <Upload
              name="video"
              listType="text"
              action="/api/upload"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>
                上传视频
              </Button>
            </Upload>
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
        </Form>
      </Modal>
    </div>
  );
};

export default ContentManagement;