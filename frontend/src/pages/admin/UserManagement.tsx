import React, { useState } from 'react';
import { Table, Card, Input, Button, Select, DatePicker, Popconfirm, message, Modal, Form, InputNumber, Switch } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { User } from '../../types';
import './UserManagement.css';

const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

const UserManagement: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [status, setStatus] = useState('');
  const [dateRange, setDateRange] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Mock data
  const users: User[] = [
    { id: 1, username: 'zhangsan', email: 'zhangsan@example.com', phone: '13800138000', role: 'student', status: 'active', createTime: '2023-01-01' },
    { id: 2, username: 'lisi', email: 'lisi@example.com', phone: '13800138001', role: 'teacher', status: 'active', createTime: '2023-01-02' },
    { id: 3, username: 'wangwu', email: 'wangwu@example.com', phone: '13800138002', role: 'student', status: 'inactive', createTime: '2023-01-03' },
    { id: 4, username: 'zhaoliu', email: 'zhaoliu@example.com', phone: '13800138003', role: 'admin', status: 'active', createTime: '2023-01-04' },
    { id: 5, username: 'qianqi', email: 'qianqi@example.com', phone: '13800138004', role: 'student', status: 'active', createTime: '2023-01-05' },
  ];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const roleMap: Record<string, string> = {
          student: '学生',
          teacher: '教师',
          admin: '管理员',
        };
        return roleMap[role] || role;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          active: { text: '激活', color: 'green' },
          inactive: { text: '未激活', color: 'red' },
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
      render: (_, record: User) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个用户吗？"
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
    setEditingUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleView = (user: User) => {
    setEditingUser(user);
    setIsViewModalVisible(true);
  };

  const handleDelete = (id: number) => {
    message.success(`删除用户 ${id} 成功`);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        message.success(editingUser ? '用户编辑成功' : '用户添加成功');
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
    <div className="user-management">
      <h1>用户管理</h1>
      
      {/* 搜索和筛选 */}
      <Card className="search-card">
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder="用户名/邮箱/手机号"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <label>状态：</label>
            <Select
              style={{ width: 120 }}
              placeholder="全部"
              value={status}
              onChange={setStatus}
            >
              <Option value="">全部</Option>
              <Option value="active">激活</Option>
              <Option value="inactive">未激活</Option>
            </Select>
          </div>
          
          <div className="form-item">
            <label>创建时间：</label>
            <RangePicker
              value={dateRange}
              onChange={setDateRange}
            />
          </div>
          
          <div className="form-item">
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
            <Button style={{ marginLeft: 12 }} onClick={handleAdd} icon={<PlusOutlined />}>
              新增用户
            </Button>
          </div>
        </div>
      </Card>

      {/* 用户列表 */}
      <Card className="table-card" style={{ marginTop: 16 }}>
        <Table
          dataSource={users}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>

      {/* 新增/编辑用户弹窗 */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          
          <Form.Item
            name="email"
            label="邮箱"
            rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '请输入有效的邮箱地址' }]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          
          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>
          
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="请选择角色">
              <Option value="student">学生</Option>
              <Option value="teacher">教师</Option>
              <Option value="admin">管理员</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="active">激活</Option>
              <Option value="inactive">未激活</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* 查看用户弹窗 */}
      <Modal
        title="查看用户"
        visible={isViewModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        {editingUser && (
          <div className="view-form">
            <div className="view-item">
              <label>ID：</label>
              <span>{editingUser.id}</span>
            </div>
            <div className="view-item">
              <label>用户名：</label>
              <span>{editingUser.username}</span>
            </div>
            <div className="view-item">
              <label>邮箱：</label>
              <span>{editingUser.email}</span>
            </div>
            <div className="view-item">
              <label>手机号：</label>
              <span>{editingUser.phone}</span>
            </div>
            <div className="view-item">
              <label>角色：</label>
              <span>
                {{
                  student: '学生',
                  teacher: '教师',
                  admin: '管理员',
                }[editingUser.role]}
              </span>
            </div>
            <div className="view-item">
              <label>状态：</label>
              <span style={{ color: editingUser.status === 'active' ? 'green' : 'red' }}>
                {editingUser.status === 'active' ? '激活' : '未激活'}
              </span>
            </div>
            <div className="view-item">
              <label>创建时间：</label>
              <span>{editingUser.createTime}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UserManagement;