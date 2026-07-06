import { useState, useEffect } from 'react';
import { adminService } from '../services/admin.service';
import message from '../../../utils/message';

export function useAdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('Tất cả');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit' | 'view'
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
    gender: 'male',
    address: '',
    dateOfBirth: '',
    status: 'active'
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [roleFilter, statusFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await adminService.getUsers();
      setUsers(data);
    } catch (err) {
      message.error("Không thể tải danh sách người dùng: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenAddModal = () => {
    setModalMode('add');
    setFormData({
      fullName: '',
      email: '',
      password: '',
      phone: '',
      role: 'customer',
      gender: 'male',
      address: '',
      dateOfBirth: '',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const handleOpenViewModal = (user) => {
    setSelectedUser(user);
    setModalMode('view');
    setFormData({
      fullName: user.name,
      email: user.email,
      phone: user.phone === 'N/A' ? '' : user.phone,
      role: user.role === 'Quản trị viên' ? 'admin' : 'customer',
      gender: user.gender || 'male',
      address: user.address || '',
      dateOfBirth: user.date_of_birth ? new Date(user.date_of_birth).toISOString().split('T')[0] : '',
      status: user.status === 'Hoạt động' ? 'active' : user.status === 'Chờ duyệt' ? 'pending' : 'blocked'
    });
    setActiveDropdown(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setModalMode('edit');
    setFormData({
      fullName: user.name,
      email: user.email,
      phone: user.phone === 'N/A' ? '' : user.phone,
      role: user.role === 'Quản trị viên' ? 'admin' : 'customer',
      gender: user.gender || 'male',
      address: user.address || '',
      dateOfBirth: user.date_of_birth ? new Date(user.date_of_birth).toISOString().split('T')[0] : '',
      status: user.status === 'Hoạt động' ? 'active' : user.status === 'Chờ duyệt' ? 'pending' : 'blocked'
    });
    setActiveDropdown(null);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalMode === 'add') {
        if (!formData.fullName || !formData.email || !formData.password) {
          message.warning("Vui lòng điền đầy đủ Họ tên, Email và Mật khẩu!");
          return;
        }
        await adminService.createUser({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          role: formData.role,
          gender: formData.gender,
          address: formData.address,
          dateOfBirth: formData.dateOfBirth
        });
        message.success("Thêm thành viên mới thành công!");
      } else if (modalMode === 'edit') {
        if (!formData.fullName) {
          message.warning("Họ tên không được để trống!");
          return;
        }
        await adminService.updateUser(selectedUser.id, {
          fullName: formData.fullName,
          phone: formData.phone,
          role: formData.role,
          gender: formData.gender,
          address: formData.address,
          dateOfBirth: formData.dateOfBirth,
          status: formData.status
        });
        message.success("Cập nhật thông tin thành viên thành công!");
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      message.error("Thao tác thất bại: " + err.message);
    }
  };

  const toggleStatus = async (userId, currentStatus) => {
    let newStatus = 'blocked';
    if (currentStatus === 'Bị khóa' || currentStatus === 'Chờ duyệt') {
      newStatus = 'active';
    } else {
      newStatus = 'blocked';
    }

    try {
      await adminService.updateUserStatus(userId, newStatus);
      message.success("Cập nhật trạng thái người dùng thành công!");
      fetchUsers();
    } catch (err) {
      message.error("Lỗi cập nhật trạng thái: " + err.message);
    }
  };

  const promoteUser = async (userId) => {
    try {
      await adminService.updateUserRole(userId, 'admin');
      message.success("Đã nâng quyền người dùng thành Quản trị viên thành công!");
      fetchUsers();
    } catch (err) {
      message.error("Lỗi nâng quyền: " + err.message);
    }
  };

  return {
    users,
    loading,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    ITEMS_PER_PAGE,
    isModalOpen,
    setIsModalOpen,
    modalMode,
    setModalMode,
    selectedUser,
    activeDropdown,
    setActiveDropdown,
    formData,
    setFormData,
    handleOpenAddModal,
    handleOpenViewModal,
    handleOpenEditModal,
    handleModalSubmit,
    toggleStatus,
    promoteUser,
    fetchUsers
  };
}
