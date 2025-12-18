import React, { useState } from 'react';
import { Table, Card, Input, Button, Select, DatePicker, Popconfirm, message, Modal, Form, Upload } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, UploadOutlined } from '@ant-design/icons';
import { Teacher } from '../../types';
import './TeacherManagement.css';

const { Option } = Select;
const { TextArea } = Input;

const TeacherManagement: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [subject, setSubject] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  // Mock data
  const teachers: Teacher[] = [
    { id: 1, name: '张老师', subject: '前端', email: 'zhang@example.com', phone: '13800138000', status: 'active', createTime: '2023-01-01' },
    { id: 2, name: '李老师', subject: '前端', email: 'li@example.com', phone: '13800138001', status: 'active', createTime: '2023-01-02' },
    { id: 3, name: '王老师', subject: '后端', email: 'wang@example.com', phone: '13800138002', status: 'active', createTime: '2023-01-03' },
    { id: 4, name: '赵老师', subject: '前端', email: 'zhao@example.com', phone: '13800138003', status: 'active', createTime: '2023-01-04' },
    { id: 5, name: '钱老师', subject: '后端', email: 'qian@example.com', phone: '13800138004', status: 'inactive', createTime: '2023-01-05' },
  ];

  const subjects = ['前端', '后端', '移动开发', '人工智能', '大数据', '云计算'];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '教师姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '教授科目',
      dataIndex: 'subject',
      key: 'subject',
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
      render: (_, record: Teacher) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个教师吗？"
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
    setEditingTeacher(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    form.setFieldsValue(teacher);
    setIsModalVisible(true);
  };

  const handleView = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setIsViewModalVisible(true);
  };

  const handleDelete = (id: number) => {
    message.success(`删除教师 ${id} 成功`);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        message.success(editingTeacher ? '教师编辑成功' : '教师添加成功');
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
    <div className="teacher-management">
      <h1>教师管理</h1>
      
      {/* 搜索和筛选 */}
      <Card className="search-card">
        <div className="search-form">
          <div className="form-item">
            <label>搜索：</label>
            <Input
              placeholder="教师姓名/邮箱"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </div>
          
          <div className="form-item">
            <label>教授科目：</label>
            <Select
              style={{ width: 120 }}
              placeholder="全部"
              value={subject}
              onChange={setSubject}
            >
              <Option value="">全部</Option>
              {subjects.map(subj => (
                <Option key={subj} value={subj}>{subj}</Option>
              ))}
            </Select>
          </div>
          
          <div className="form-item">
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
            <Button style={{ marginLeft: 12 }} onClick={handleAdd} icon={<PlusOutlined />}>
              新增教师
            </Button>
          </div>
        </div>
      </Card>

      {/* 教师列表 */}
      <Card className="table-card" style={{ marginTop: 16 }}>
        <Table
          dataSource={teachers}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>

      {/* 新增/编辑教师弹窗 */}
      <Modal
        title={editingTeacher ? '编辑教师' : '新增教师'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="教师姓名"
            rules={[{ required: true, message: '请输入教师姓名' }]}
          >
            <Input placeholder="请输入教师姓名" />
          </Form.Item>
          
          <Form.Item
            name="subject"
            label="教授科目"
            rules={[{ required: true, message: '请选择教授科目' }]}
          >
            <Select placeholder="请选择教授科目">
              {subjects.map(subj => (
                <Option key={subj} value={subj}>{subj}</Option>
              ))}
            </Select>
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
            name="bio"
            label="教师简介"
          >
            <TextArea rows={4} placeholder="请输入教师简介" />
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
          
          <Form.Item
            name="avatar"
            label="头像"
          >
            <Upload
              name="avatar"
              listType="picture-circle"
              action="/api/upload"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>
                上传头像
              </Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>

      {/* 查看教师弹窗 */}
      <Modal
        title="查看教师"
        visible={isViewModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        {editingTeacher && (
          <div className="view-form">
            <div className="view-item">
              <label>教师姓名：</label>
              <span>{editingTeacher.name}</span>
            </div>
            <div className="view-item">
              <label>教授科目：</label>
              <span>{editingTeacher.subject}</span>
            </div>
            <div className="view-item">
              <label>邮箱：</label>
              <span>{editingTeacher.email}</span>
            </div>
            <div className="view-item">
              <label>手机号：</label>
              <span>{editingTeacher.phone}</span>
            </div>
            <div className="view-item">
              <label>状态：</label>
              <span style={{ color: editingTeacher.status === 'active' ? 'green' : 'red' }}>
                {editingTeacher.status === 'active' ? '激活' : '未激活'}
              </span>
            </div>
            <div className="view-item">
              <label>创建时间：</label>
              <span>{editingTeacher.createTime}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TeacherManagement;