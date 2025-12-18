import React from 'react'
import { motion } from 'framer-motion'
import CourseCard from '../components/CourseCard'

const Home: React.FC = () => {
  // 模拟课程数据
  const courses = [
    {
      id: 1,
      title: 'React从入门到精通',
      description: '全面学习React框架，从基础到高级，掌握React开发技能',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 1, name: '张三' },
      duration: 1200,
      price: 99.9
    },
    {
      id: 2,
      title: 'TypeScript实战指南',
      description: '深入学习TypeScript，提高代码质量和开发效率',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 2, name: '李四' },
      duration: 800,
      price: 69.9
    },
    {
      id: 3,
      title: 'Node.js后端开发',
      description: '学习Node.js开发后端应用，掌握Express、MongoDB等技术',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 3, name: '王五' },
      duration: 1500,
      price: 129.9
    },
    {
      id: 4,
      title: '前端性能优化',
      description: '学习前端性能优化技术，提高网站加载速度和用户体验',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 1, name: '张三' },
      duration: 600,
      price: 49.9
    },
    {
      id: 5,
      title: 'Vue.js实战开发',
      description: '全面学习Vue.js框架，从基础到高级，掌握Vue开发技能',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 2, name: '李四' },
      duration: 1000,
      price: 89.9
    },
    {
      id: 6,
      title: '数据库设计与优化',
      description: '学习数据库设计原则和优化技巧，提高数据库性能',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 3, name: '王五' },
      duration: 900,
      price: 79.9
    }
  ]

  return (
    <div className="home">
      {/* 轮播图 */}
      <motion.section 
        className="hero" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.5 }}
      >
        <div className="hero-content">
          <h1>欢迎来到在线教育平台</h1>
          <p>学习改变未来，选择适合你的课程，开启学习之旅</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => window.location.href='/courses'}>浏览课程</button>
            <button className="btn" style={{ marginLeft: '10px' }}>了解更多</button>
          </div>
        </div>
      </motion.section>

      {/* 推荐课程 */}
      <section className="recommended-courses">
        <div className="section-header">
          <h2>推荐课程</h2>
          <a href="/courses" className="view-all">查看全部</a>
        </div>
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              description={course.description}
              coverImage={course.coverImage}
              teacher={course.teacher}
              duration={course.duration}
              price={course.price}
            />
          ))}
        </div>
      </section>

      {/* 学习路径 */}
      <section className="learning-path">
        <div className="section-header">
          <h2>热门学习路径</h2>
          <a href="/learning-path" className="view-all">查看全部</a>
        </div>
        <div className="path-grid">
          <motion.div 
            className="path-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="path-icon">🎯</div>
            <h3>前端开发工程师</h3>
            <p>从HTML/CSS/JavaScript基础到React/Vue高级应用开发</p>
            <div className="path-courses">包含12门课程</div>
          </motion.div>
          <motion.div 
            className="path-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="path-icon">💻</div>
            <h3>后端开发工程师</h3>
            <p>学习Node.js、Java、Python等后端技术，掌握服务器开发</p>
            <div className="path-courses">包含15门课程</div>
          </motion.div>
          <motion.div 
            className="path-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="path-icon">📱</div>
            <h3>移动应用开发</h3>
            <p>学习iOS和Android应用开发，掌握移动端开发技能</p>
            <div className="path-courses">包含10门课程</div>
          </motion.div>
        </div>
      </section>

      {/* 热门教师 */}
      <section className="popular-teachers">
        <div className="section-header">
          <h2>热门教师</h2>
        </div>
        <div className="teachers-grid">
          <motion.div 
            className="teacher-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="teacher-avatar">
              <img src="https://via.placeholder.com/100" alt="教师头像" />
            </div>
            <h3>张三</h3>
            <p>前端开发专家</p>
            <div className="teacher-courses">5门课程</div>
          </motion.div>
          <motion.div 
            className="teacher-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="teacher-avatar">
              <img src="https://via.placeholder.com/100" alt="教师头像" />
            </div>
            <h3>李四</h3>
            <p>后端开发专家</p>
            <div className="teacher-courses">7门课程</div>
          </motion.div>
          <motion.div 
            className="teacher-card" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="teacher-avatar">
              <img src="https://via.placeholder.com/100" alt="教师头像" />
            </div>
            <h3>王五</h3>
            <p>数据库专家</p>
            <div className="teacher-courses">6门课程</div>
          </motion.div>
        </div>
      </section>

      {/* 样式 */}
      <style>{`
        .home {
          padding: 20px 0;
        }

        /* 轮播图样式 */
        .hero {
          background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%);
          color: white;
          padding: 100px 0;
          text-align: center;
          margin-bottom: 40px;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 48px;
          margin-bottom: 20px;
          color: white;
        }

        .hero p {
          font-size: 20px;
          margin-bottom: 30px;
          color: rgba(255, 255, 255, 0.9);
        }

        /* 章节标题样式 */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .section-header h2 {
          font-size: 24px;
          margin: 0;
        }

        .view-all {
          color: var(--primary-color);
          font-weight: 500;
          transition: color 0.3s;
        }

        .view-all:hover {
          color: var(--primary-hover);
        }

        /* 课程网格样式 */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        /* 学习路径样式 */
        .learning-path {
          margin: 40px 0;
          padding: 40px 0;
          background-color: var(--background-color);
        }

        .path-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .path-card {
          background-color: var(--card-background);
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: all 0.3s;
        }

        .path-icon {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .path-card h3 {
          font-size: 20px;
          margin-bottom: 10px;
        }

        .path-card p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }

        .path-courses {
          color: var(--primary-color);
          font-weight: 500;
        }

        /* 热门教师样式 */
        .popular-teachers {
          margin: 40px 0;
        }

        .teachers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }

        .teacher-card {
          background-color: var(--card-background);
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: all 0.3s;
        }

        .teacher-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 15px;
        }

        .teacher-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .teacher-card h3 {
          font-size: 18px;
          margin-bottom: 5px;
        }

        .teacher-card p {
          color: var(--text-secondary);
          font-size: 14px;
          margin-bottom: 10px;
        }

        .teacher-courses {
          color: var(--primary-color);
          font-size: 14px;
          font-weight: 500;
        }

        /* 响应式设计 */
        @media (max-width: 767px) {
          .hero {
            padding: 60px 0;
          }

          .hero h1 {
            font-size: 32px;
          }

          .hero p {
            font-size: 16px;
          }

          .courses-grid {
            grid-template-columns: 1fr;
          }

          .path-grid {
            grid-template-columns: 1fr;
          }

          .teachers-grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          }
        }
      `}</style>
    </div>
  )
}

export default Home
