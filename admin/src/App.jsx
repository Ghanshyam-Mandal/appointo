import React from 'react';
import Login from './pages/login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AdminContext } from './context/adminContext';
import Navbar from './components/navbar';
import Sidebar from './components/sidebar';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Admin/dashboard';
import AllAppointments from './pages/Admin/allAppointments';
import AddDoctor from './pages/Admin/addDoctor';
import DoctorList from './pages/Admin/doctorList';

function App() {
  const { aToken } = useContext(AdminContext);
  return aToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          <Route path='/' element={<></>} />
          <Route path='/admin-dashboard' element={<Dashboard />} />
          <Route path='/all-appointments' element={<AllAppointments />} />
          <Route path='/add-doctor' element={<AddDoctor />} />
          <Route path='/doctor-list' element={<DoctorList />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  );
}

export default App;
