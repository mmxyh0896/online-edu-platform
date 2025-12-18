import React, { useState } from 'react';
import { Table, Card, Input, Button, Select, Popconfirm, message, Modal, Form } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { Comment, Question } from '../../types';
import './InteractionManagement.css';

const { Option } = Select;
const { TextArea } = Input;

const InteractionManagement: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [type, setType] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('comments');
  const [form] = Form.useForm();

  // Mock data - 评论
  const comments: Comment[] = [
    { id: 1, courseId: 1, courseName: 'React进阶', userId: 1, username: 'zhangsan', content: '这门课程非常好，学到了很多东西！', rating: 5, createTime: '2023-01-15 14:30', status: 'approved' },
    { id: 2, courseId: 2, courseName: 'TypeScript基础', userId: 2, username: 'lisi', content: '课程内容很全面，老师讲解清晰。', rating: 4, createTime: '2023-01-15 10:20', status: 'approved' },
    { id: 3, courseId: 1, courseName: 'React进阶', userId: 3, username: 'wangwu', content: '章节安排合理，适合有一定基础的学习者。', rating: 4, createTime: '2023-01-15 09:15', status: 'approved' },
    { id: 4, courseId: 3, courseName: 'Node.js实战', userId: 4, username: 'zhaoliu', content: '实战案例很实用，对工作帮助很大。', rating: 5, createTime: '2023-01-15 16:45', status: 'approved' },
    { id: 5, courseId: 2, courseName: 'TypeScript基础', userId: 5, username: 'qianqi', content: '入门很好的课程，推荐给大家。', rating: 5, createTime: '2023-01-15 13:20', status: 'pending' },
  ];

  // Mock data - 问答
  const questions: Question[] = [
    { id: 1, courseId: 1, courseName: 'React进阶', userId: 1, username: 'zhangsan', title: 'React Hooks 如何处理异步数据？', content: '在使用 useEffect 时，如何正确处理异步数据？', answer: '可以使用 async/await 结合 useEffect，或者使用 axios 的 cancel token 来处理。', createTime: '2023-01-15 14:30', status: 'answered' },
    { id: 2, courseId: 2, courseName: 'TypeScript基础', userId: 2, username: 'lisi', title: 'interface 和 type 的区别是什么？', content: '在 TypeScript 中，interface 和 type 都可以用来定义类型，它们有什么区别？', answer: 'interface 可以被继承和合并，type 不能；type 可以定义基本类型的别名，interface 不能。', createTime: '2023-01-15 10:20', status: 'answered' },
    { id: 3, courseId: 3, courseName: 'Node.js实战', userId: 3, username: 'wangwu', title: '如何优化 Node.js 应用的性能？', content: '我的 Node.js 应用在高并发下性能下降，有什么优化建议？', answer: '', createTime: '2023-01-15 09:15', status: 'pending' },
  ];

  const commentColumns = [
    {
      title: '课程',
      dataIndex: 'courseName',
      key: 'courseName',
    },
    {
      title: '用户',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
    },
    {
      title: '评分',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => '★'.repeat(rating) + '☆'.repeat(5 - rating),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          approved: { text: '已通过', color: 'green' },
          pending: { text: '待审核', color: 'orange' },
          rejected: { text: '已拒绝', color: 'red' },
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
      render: (_, record: Comment) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个评论吗？"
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

  const questionColumns = [
    {
      title: '课程',
      dataIndex: 'courseName',
      key: 'courseName',
    },
    {
      title: '用户',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          answered: { text: '已回答', color: 'green' },
          pending: { text: '待回答', color: 'orange' },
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
      render: (_, record: Question) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            回答
          </Button>
          <Popconfirm
            title="确定要删除这个问题吗？"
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
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: any) => {
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleView = (record: any) => {
    message.info(`查看互动内容 ${record.id}`);
  };

  const handleDelete = (id: number) => {
    message.success(`删除互动内容 ${id} 成功`);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        message.success('操作成功');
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
    <div className="interaction-management">
      <h1>互动交流管理</h1>
      
      {/* 标签页切换 */}
      <div className="tab-container">
        <Button 
          type={activeTab === 'comments' ? 'primary' : 'default'} 
          onClick={() => setActiveTab('comments')}
          style={{ marginRight: 8 }}
        >
          评论管理
        </Button>
        <Button 
          type={activeTab === 'questions' ? 'primary' : 'default'} 
          onClick={() => setActiveTab('questions')}
        >
          问答管理
        </Button>
      </div>
      
      {/* 搜索和筛选 */}
      <Card className="search-card" style={{ marginTop: 16 }}>
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder={activeTab === 'comments' ? '评论内容/用户名' : '问题标题/用户名'}
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
          </div>
        </div>
      </Card>

      {/* 互动内容列表 */}
      <Card className="table-card" style={{ marginTop: 16 }}>
        <Table
          dataSource={activeTab === 'comments' ? comments : questions}
          columns={activeTab === 'comments' ? commentColumns : questionColumns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>

      {/* 查看/编辑弹窗 */}
      <Modal
        title={activeTab === 'comments' ? '查看评论' : '回答问题'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          {activeTab === 'comments' ? (
            // 评论表单
            <>
              <Form.Item
                name="content"
                label="评论内容"
              >
                <TextArea rows={4} readOnly />
              </Form.Item>
              <Form.Item
                name="rating"
                label="评分"
              >
                <InputNumber min={1} max={5} readOnly />
              </Form.Item>
              <Form.Item
                name="status"
                label="状态"
              >
                <Select>
                  <Option value="approved">已通过</Option>
                  <Option value="pending">待审核</Option>
                  <Option value="rejected">已拒绝</Option>
                </Select>
              </Form.Item>
            </>
          ) : (
            // 问答表单
            <>
              <Form.Item
                name="title"
                label="问题标题"
              >
                <Input readOnly />
              </Form.Item>
              <Form.Item
                name="content"
                label="问题内容"
              >
                <TextArea rows={4} readOnly />
              </Form.Item>
              <Form.Item
                name="answer"
                label="回答"
                rules={[{ required: true, message: '请输入回答' }]}
              >
                <TextArea rows={4} placeholder="请输入回答" />
              </Form.Item>
              <Form.Item
                name="status"
                label="状态"
              >
                <Select>
                  <Option value="answered">已回答</Option>
                  <Option value="pending">待回答</Option>
                </Select>
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default InteractionManagement;