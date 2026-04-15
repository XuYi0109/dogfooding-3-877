import { useState, useEffect } from 'react';
import { employeeApi } from './api/employeeApi';
import { Employee } from './types/employee';
import './App.css';

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState<Partial<Employee>>({});
  const [message, setMessage] = useState('');

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await employeeApi.getAllEmployees();
      setEmployees(data);
    } catch (error) {
      setMessage('获取员工数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleAdd = () => {
    setEditingEmployee(null);
    setFormData({ status: '在职' });
    setShowModal(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('确定要删除该员工信息吗？')) {
      try {
        await employeeApi.deleteEmployee(id);
        setMessage('删除成功');
        fetchEmployees();
      } catch (error) {
        setMessage('删除失败');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await employeeApi.updateEmployee(editingEmployee.id, formData as Employee);
        setMessage('更新成功');
      } else {
        await employeeApi.createEmployee(formData as Omit<Employee, 'id'>);
        setMessage('添加成功');
      }
      setShowModal(false);
      fetchEmployees();
    } catch (error) {
      setMessage('操作失败');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatDate = (date: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('zh-CN');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>员工管理系统</h1>
      </header>

      <main className="content">
        <div className="toolbar">
          <button className="btn btn-primary" onClick={handleAdd}>
            + 添加员工
          </button>
          <button className="btn btn-default" onClick={fetchEmployees}>
            🔄 刷新
          </button>
        </div>

        {message && <div className="message">{message}</div>}

        <div className="table-container">
          <h2>员工列表</h2>
          {loading ? (
            <div className="loading">加载中...</div>
          ) : (
            <table className="employee-table">
              <thead>
                <tr>
                  <th>员工编号</th>
                  <th>姓名</th>
                  <th>性别</th>
                  <th>部门</th>
                  <th>职位</th>
                  <th>入职日期</th>
                  <th>邮箱</th>
                  <th>电话</th>
                  <th>薪资</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id}>
                    <td>{emp.employeeNo}</td>
                    <td>{emp.name}</td>
                    <td>{emp.gender}</td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>
                    <td>{formatDate(emp.hireDate)}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>¥{emp.salary?.toLocaleString()}</td>
                    <td><span className={`status status-${emp.status}`}>{emp.status}</span></td>
                    <td>
                      <button className="btn-link btn-edit" onClick={() => handleEdit(emp)}>
                        编辑
                      </button>
                      <button className="btn-link btn-delete" onClick={() => handleDelete(emp.id)}>
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingEmployee ? '编辑员工' : '添加员工'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>员工编号 *</label>
                  <input
                    type="text"
                    name="employeeNo"
                    value={formData.employeeNo || ''}
                    onChange={handleInputChange}
                    required
                    placeholder="请输入员工编号"
                  />
                </div>
                <div className="form-group">
                  <label>姓名 *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    required
                    placeholder="请输入姓名"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>性别 *</label>
                  <select
                    name="gender"
                    value={formData.gender || ''}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">请选择</option>
                    <option value="男">男</option>
                    <option value="女">女</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>部门 *</label>
                  <select
                    name="department"
                    value={formData.department || ''}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">请选择</option>
                    <option value="技术部">技术部</option>
                    <option value="人事部">人事部</option>
                    <option value="财务部">财务部</option>
                    <option value="市场部">市场部</option>
                    <option value="运营部">运营部</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>职位 *</label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position || ''}
                    onChange={handleInputChange}
                    required
                    placeholder="请输入职位"
                  />
                </div>
                <div className="form-group">
                  <label>入职日期</label>
                  <input
                    type="date"
                    name="hireDate"
                    value={formData.hireDate || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>邮箱</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    placeholder="请输入邮箱"
                  />
                </div>
                <div className="form-group">
                  <label>电话</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    placeholder="请输入电话"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>薪资</label>
                  <input
                    type="number"
                    name="salary"
                    value={formData.salary || ''}
                    onChange={handleInputChange}
                    placeholder="请输入薪资"
                  />
                </div>
                <div className="form-group">
                  <label>状态 *</label>
                  <select
                    name="status"
                    value={formData.status || ''}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">请选择</option>
                    <option value="在职">在职</option>
                    <option value="离职">离职</option>
                    <option value="休假">休假</option>
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-default" onClick={() => setShowModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  确定
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
