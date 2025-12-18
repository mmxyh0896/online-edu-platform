import React, { useState } from 'react'
import { motion } from 'framer-motion'
import CourseCard from '../components/CourseCard'

const Courses: React.FC = () => {
  // 模拟课程数据
  const [courses] = useState([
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
    },
    {
      id: 7,
      title: '微服务架构设计',
      description: '学习微服务架构设计原则和实践，掌握Spring Cloud等技术',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 2, name: '李四' },
      duration: 1800,
      price: 159.9
    },
    {
      id: 8,
      title: '机器学习基础',
      description: '学习机器学习的基本概念和算法，掌握Python机器学习库',
      coverImage: 'https://via.placeholder.com/300x200',
      teacher: { id: 3, name: '王五' },
      duration: 1600,
      price: 149.9
    }
  ])

  // 搜索状态
  const [searchTerm, setSearchTerm] = useState('')
  // 分页状态
  const [currentPage, setCurrentPage] = useState(1)
  
  // 搜索处理函数
  const handleSearch = () => {
    console.log('搜索:', searchTerm)
    // 这里可以添加实际的搜索逻辑
  }
  
  // 分页处理函数
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    console.log('切换到第', page, '页')
    // 这里可以添加实际的分页逻辑
  }
  
  return (
    <div className="courses">
      {/* 页面标题 */}
      <motion.div 
        className="page-header" 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>课程列表</h1>
        <p>浏览我们的所有课程，找到适合你的学习内容</p>
      </motion.div>

      {/* 筛选和搜索 */}
      <div className="filters">
        <div className="search-box">
          <input 
            type="text" 
            placeholder="搜索课程..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>搜索</button>
        </div>
        <div className="filter-options">
          <select>
            <option value="">所有分类</option>
            <option value="frontend">前端开发</option>
            <option value="backend">后端开发</option>
            <option value="mobile">移动开发</option>
            <option value="database">数据库</option>
            <option value="ai">人工智能</option>
          </select>
          <select>
            <option value="">排序方式</option>
            <option value="newest">最新发布</option>
            <option value="popular">最受欢迎</option>
            <option value="price-asc">价格从低到高</option>
            <option value="price-desc">价格从高到低</option>
          </select>
        </div>
      </div>

      {/* 课程列表 */}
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

      {/* 分页 */}
      <div className="pagination">
        <button 
          className={`page-btn ${currentPage === 1 ? 'disabled' : ''}`} 
          onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          上一页
        </button>
        {[1, 2, 3, 4, 5].map(page => (
          <button 
            key={page}
            className={`page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}
        <button 
          className="page-btn"
          onClick={() => handlePageChange(currentPage + 1)}
        >
          下一页
        </button>
      </div>

      {/* 样式 */}
      <style>{`
        .courses {
          padding: 20px 0;
        }

        .page-header {
          margin-bottom: 30px;
        }

        .page-header h1 {
          font-size: 32px;
          margin: 0 0 10px 0;
        }

        .page-header p {
          font-size: 16px;
          color: var(--text-secondary);
          margin: 0;
        }

        /* 筛选和搜索样式 */
        .filters {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          max-width: 400px;
        }

        .search-box input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid var(--border-color);
          border-radius: 4px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.3s;
        }

        .search-box input:focus {
          border-color: var(--primary-color);
        }

        .search-btn {
          padding: 10px 20px;
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.3s;
        }

        .search-btn:hover {
          background-color: var(--primary-hover);
        }

        .filter-options {
          display: flex;
          gap: 10px;
        }

        .filter-options select {
          padding: 10px 15px;
          border: 1px solid var(--border-color);
          border-radius: 4px;
          font-size: 14px;
          outline: none;
          background-color: white;
          cursor: pointer;
          transition: border-color 0.3s;
        }

        .filter-options select:focus {
          border-color: var(--primary-color);
        }

        /* 课程网格样式 */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        /* 分页样式 */
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin-top: 30px;
        }

        .page-btn {
          padding: 8px 16px;
          border: 1px solid var(--border-color);
          background-color: white;
          color: var(--text-primary);
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s;
        }

        .page-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .page-btn.active {
          background-color: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }

        .page-btn.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .page-btn.disabled:hover {
          border-color: var(--border-color);
          color: var(--text-primary);
        }

        /* 响应式设计 */
        @media (max-width: 767px) {
          .filters {
            flex-direction: column;
            align-items: stretch;
          }

          .search-box {
            max-width: 100%;
          }

          .filter-options {
            flex-direction: column;
          }

          .courses-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default Courses
