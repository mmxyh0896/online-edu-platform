import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()
  const [showScrollTop, setShowScrollTop] = useState(false)
  
  // 监听滚动事件，控制回到顶部按钮的显示与隐藏
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // 平滑滚动到顶部
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }
  
  return (
    <div className="layout">
      {/* 导航栏 */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                在线教育平台
              </motion.h1>
            </Link>
            <nav className="nav">
              <ul>
                <li>
                  <Link 
                    to="/" 
                    className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                  >
                    首页
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/courses" 
                    className={`nav-link ${location.pathname.startsWith('/courses') ? 'active' : ''}`}
                  >
                    课程列表
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/learning-path" 
                    className={`nav-link ${location.pathname === '/learning-path' ? 'active' : ''}`}
                  >
                    学习路径
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/user" 
                    className={`nav-link ${location.pathname.startsWith('/user') ? 'active' : ''}`}
                  >
                    个人中心
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="user-actions">
              <Link to="/login" className="nav-btn btn-primary">登录</Link>
              <Link to="/register" className="nav-btn btn-primary" style={{ marginLeft: '10px' }}>注册</Link>
            </div>
          </div>
        </div>
      </header>
      
      {/* 主要内容区 */}
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
      
      {/* 页脚 */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>关于我们</h3>
              <p>在线教育平台致力于提供高质量的在线课程，帮助学习者实现自我提升。</p>
            </div>
            <div className="footer-section">
              <h3>快速链接</h3>
              <ul>
                <li><Link to="/">首页</Link></li>
                <li><Link to="/courses">课程列表</Link></li>
                <li><Link to="/learning-path">学习路径</Link></li>
                <li><Link to="/user">个人中心</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>联系方式</h3>
              <p>邮箱：contact@example.com</p>
              <p>电话：400-123-4567</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 在线教育平台. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* 回到顶部按钮 */}
      <motion.button
        className="scroll-top-btn"
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        animate={{ opacity: showScrollTop ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ display: showScrollTop ? 'block' : 'none' }}
      >
        ↑
      </motion.button>
      
      {/* 布局样式 */}
      <style>{`
        .layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        
        .header {
          background-color: #fff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }
        
        .logo h1 {
          font-size: 24px;
          color: var(--primary-color);
          margin: 0;
        }
        
        .nav ul {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .nav li {
          margin: 0 20px;
        }
        
        .nav-link {
          color: var(--text-primary);
          font-weight: 500;
          padding: 8px 12px;
          border-radius: 4px;
          transition: all 0.3s;
          display: inline-block;
        }
        
        .nav-link:hover {
          color: var(--primary-color);
          background-color: var(--background-color);
        }
        
        .nav-link.active {
          color: var(--primary-color);
          background-color: var(--background-color);
        }
        
        .user-actions {
          display: flex;
          align-items: center;
        }
        
        /* 导航按钮样式 */
        .nav-btn {
          display: inline-block;
          padding: 8px 16px;
          border: none;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          text-align: center;
          background-color: var(--primary-color);
          color: white;
        }
        
        .nav-btn:hover {
          background-color: var(--primary-hover);
          color: white;
        }
        
        .nav-btn:active {
          background-color: var(--primary-active);
        }
        
        .main {
          flex: 1;
          padding: 20px 0;
        }
        
        .footer {
          background-color: #333;
          color: white;
          padding: 40px 0;
          margin-top: 40px;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .footer-section h3 {
          color: white;
          margin-bottom: 20px;
        }
        
        .footer-section p,
        .footer-section li {
          color: #ccc;
          margin-bottom: 10px;
        }
        
        .footer-section ul {
          list-style: none;
          padding: 0;
        }
        
        .footer-section a {
          color: #ccc;
          transition: color 0.3s;
        }
        
        .footer-section a:hover {
          color: var(--primary-color);
        }
        
        .footer-bottom {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid #555;
          color: #999;
        }
        
        /* 回到顶部按钮样式 */
        .scroll-top-btn {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--primary-color);
          color: white;
          border: none;
          font-size: 20px;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: all 0.3s;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .scroll-top-btn:hover {
          background-color: var(--primary-hover);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        
        /* 响应式设计 */
        @media (max-width: 767px) {
          .header-content {
            flex-direction: column;
            height: auto;
            padding: 15px 0;
          }
          
          .nav {
            margin: 15px 0;
          }
          
          .nav ul {
            flex-direction: column;
            align-items: center;
          }
          
          .nav li {
            margin: 10px 0;
          }
          
          .user-actions {
            margin-top: 15px;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .scroll-top-btn {
            bottom: 20px;
            right: 20px;
            width: 35px;
            height: 35px;
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  )
}

export default Layout
