import { Modal, Form, Input, Select, DatePicker, InputNumber, message } from 'antd';
import { Employee } from '../types/employee';
import dayjs from 'dayjs';

interface EmployeeModalProps {
  visible: boolean;
  employee: Employee | null;
  onCancel: () => void;
  onSubmit: (values: any) => Promise<void>;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({ visible, employee, onCancel, onSubmit }) => {
  const [form] = Form.useForm();
  const isEdit = !!employee;

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (values.hireDate) {
        values.hireDate = values.hireDate.format('YYYY-MM-DD');
      }
      await onSubmit(values);
      message.success(isEdit ? '更新成功' : '添加成功');
      form.resetFields();
    } catch (error) {
      console.error('提交失败:', error);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑员工' : '添加员工'}
      open={visible}
      onOk={handleOk}
      onCancel={() => {
        onCancel();
        form.resetFields();
      }}
      okText="确定"
      cancelText="取消"
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={
          employee
            ? {
                ...employee,
                hireDate: employee.hireDate ? dayjs(employee.hireDate) : null,
              }
            : {}
        }
      >
        <Form.Item
          name="employeeNo"
          label="员工编号"
          rules={[{ required: true, message: '请输入员工编号' }]}
        >
          <Input placeholder="请输入员工编号" />
        </Form.Item>

        <Form.Item
          name="name"
          label="姓名"
          rules={[{ required: true, message: '请输入姓名' }]}
        >
          <Input placeholder="请输入姓名" />
        </Form.Item>

        <Form.Item
          name="gender"
          label="性别"
          rules={[{ required: true, message: '请选择性别' }]}
        >
          <Select placeholder="请选择性别">
            <Select.Option value="男">男</Select.Option>
            <Select.Option value="女">女</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="department"
          label="部门"
          rules={[{ required: true, message: '请选择部门' }]}
        >
          <Select placeholder="请选择部门">
            <Select.Option value="技术部">技术部</Select.Option>
            <Select.Option value="人事部">人事部</Select.Option>
            <Select.Option value="财务部">财务部</Select.Option>
            <Select.Option value="市场部">市场部</Select.Option>
            <Select.Option value="运营部">运营部</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="position"
          label="职位"
          rules={[{ required: true, message: '请输入职位' }]}
        >
          <Input placeholder="请输入职位" />
        </Form.Item>

        <Form.Item name="hireDate" label="入职日期">
          <DatePicker style={{ width: '100%' }} placeholder="请选择入职日期" />
        </Form.Item>

        <Form.Item name="email" label="邮箱" rules={[{ type: 'email', message: '请输入有效的邮箱地址' }]}>
          <Input placeholder="请输入邮箱" />
        </Form.Item>

        <Form.Item name="phone" label="电话">
          <Input placeholder="请输入电话" />
        </Form.Item>

        <Form.Item name="salary" label="薪资">
          <InputNumber style={{ width: '100%' }} placeholder="请输入薪资" prefix="¥" />
        </Form.Item>

        <Form.Item
          name="status"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select placeholder="请选择状态">
            <Select.Option value="在职">在职</Select.Option>
            <Select.Option value="离职">离职</Select.Option>
            <Select.Option value="休假">休假</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EmployeeModal;
