import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Login from './pages/Login'
import Register from './pages/Register'
// 注释掉不存在的页面引用
// import TeacherDetail from './pages/TeacherDetail'
// import LearningPath from './pages/LearningPath'
// import UserCenter from './pages/UserCenter'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  return (
    <Router>
      <Routes>
        {/* 管理后台路由，不需要Layout包装 */}
        <Route path="/admin/*" element={<AdminDashboard />} />
        
        {/* 前台页面路由 */}
        {/* 无需Layout的页面 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* 需要Layout的页面 */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:id" element={<CourseDetail />} />
              {/* 移除不存在页面的路由配置 */}
              {/* <Route path="/teachers/:id" element={<TeacherDetail />} /> */}
              {/* <Route path="/learning-path" element={<LearningPath />} /> */}
              {/* <Route path="/user" element={<UserCenter />} /> */}
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  )
}

export default App
