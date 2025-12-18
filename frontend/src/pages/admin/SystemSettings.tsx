import React, { useState } from 'react';
import { Card, Form, Input, Button, Switch, Select, Upload, message } from 'antd';
import { UploadOutlined, SaveOutlined, ReloadOutlined } from '@ant-design/icons';
import './SystemSettings.css';

const { Option } = Select;
const { TextArea } = Input;

const SystemSettings: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    form.validateFields()
      .then(values => {
        setLoading(true);
        // 模拟保存操作
        setTimeout(() => {
          setLoading(false);
          message.success('保存成功');
        }, 1000);
      })
      .catch(errorInfo => {
        console.log('表单验证失败:', errorInfo);
      });
  };

  const handleReset = () => {
    form.resetFields();
    message.info('已重置表单');
  };

  return (
    <div className="system-settings">
      <h1>系统设置</h1>
      
      {/* 系统基本设置 */}
      <Card title="系统基本设置" className="settings-card" style={{ marginTop: 16 }}>
        <Form form={form} layout="vertical">
          <Form.Item
            name="siteName"
            label="网站名称"
            rules={[{ required: true, message: '请输入网站名称' }]}
          >
            <Input placeholder="请输入网站名称" />
          </Form.Item>
          
          <Form.Item
            name="siteDescription"
            label="网站描述"
          >
            <TextArea rows={4} placeholder="请输入网站描述" />
          </Form.Item>
          
          <Form.Item
            name="siteLogo"
            label="网站Logo"
          >
            <Upload
              name="siteLogo"
              listType="picture"
              action="/api/upload"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>
                上传Logo
              </Button>
            </Upload>
          </Form.Item>
          
          <Form.Item
            name="siteFavicon"
            label="网站图标"
          >
            <Upload
              name="siteFavicon"
              listType="picture"
              action="/api/upload"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>
                上传图标
              </Button>
            </Upload>
          </Form.Item>
          
          <Form.Item
            name="contactEmail"
            label="联系邮箱"
            rules={[{ type: 'email', message: '请输入有效的邮箱地址' }]}
          >
            <Input placeholder="请输入联系邮箱" />
          </Form.Item>
          
          <Form.Item
            name="contactPhone"
            label="联系电话"
          >
            <Input placeholder="请输入联系电话" />
          </Form.Item>
          
          <Form.Item
            name="isMaintainanceMode"
            label="维护模式"
          >
            <Switch checkedChildren="开启" unCheckedChildren="关闭" />
          </Form.Item>
          
          <Form.Item
            name="maintainanceMessage"
            label="维护模式提示信息"
          >
            <TextArea rows={4} placeholder="请输入维护模式提示信息" />
          </Form.Item>
          
          <Form.Item
            name="copyrightInfo"
            label="版权信息"
          >
            <Input placeholder="请输入版权信息" />
          </Form.Item>
        </Form>
      </Card>
      
      {/* 邮件设置 */}
      <Card title="邮件设置" className="settings-card" style={{ marginTop: 16 }}>
        <Form form={form} layout="vertical">
          <Form.Item
            name="smtpHost"
            label="SMTP服务器"
          >
            <Input placeholder="请输入SMTP服务器" />
          </Form.Item>
          
          <Form.Item
            name="smtpPort"
            label="SMTP端口"
          >
            <InputNumber style={{ width: '100%' }} placeholder="请输入SMTP端口" />
          </Form.Item>
          
          <Form.Item
            name="smtpUsername"
            label="SMTP用户名"
          >
            <Input placeholder="请输入SMTP用户名" />
          </Form.Item>
          
          <Form.Item
            name="smtpPassword"
            label="SMTP密码"
          >
            <Input.Password placeholder="请输入SMTP密码" />
          </Form.Item>
          
          <Form.Item
            name="smtpFromEmail"
            label="发件人邮箱"
          >
            <Input placeholder="请输入发件人邮箱" />
          </Form.Item>
          
          <Form.Item
            name="smtpFromName"
            label="发件人名称"
          >
            <Input placeholder="请输入发件人名称" />
          </Form.Item>
        </Form>
      </Card>
      
      {/* 缓存设置 */}
      <Card title="缓存设置" className="settings-card" style={{ marginTop: 16 }}>
        <Form form={form} layout="vertical">
          <Form.Item
            name="cacheEnabled"
            label="启用缓存"
          >
            <Switch checkedChildren="开启" unCheckedChildren="关闭" />
          </Form.Item>
          
          <Form.Item
            name="cacheExpireTime"
            label="缓存过期时间（分钟）"
          >
            <InputNumber style={{ width: '100%' }} placeholder="请输入缓存过期时间" />
          </Form.Item>
        </Form>
      </Card>
      
      {/* 操作按钮 */}
      <div className="action-buttons" style={{ marginTop: 24 }}>
        <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} loading={loading}>
          保存设置
        </Button>
        <Button style={{ marginLeft: 12 }} icon={<ReloadOutlined />} onClick={handleReset}>
          重置表单
        </Button>
      </div>
    </div>
  );
};

export default SystemSettings;