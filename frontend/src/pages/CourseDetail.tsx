import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  
  // 模拟课程详情数据
  const [course] = useState({
    id: parseInt(id || '1'),
    title: 'React从入门到精通',
    description: '全面学习React框架，从基础到高级，掌握React开发技能。本课程涵盖React核心概念、组件开发、状态管理、路由、性能优化等内容，适合前端开发者学习。',
    coverImage: 'https://via.placeholder.com/800x400',
    teacher: {
      id: 1,
      name: '张三',
      avatar: 'https://via.placeholder.com/100',
      bio: '前端开发专家，拥有10年开发经验，精通React、Vue等前端框架，曾参与多个大型项目的开发和架构设计。',
      experience: '10年前端开发经验',
      specialties: 'React、Vue、TypeScript'
    },
    category: '前端开发',
    duration: 1200,
    price: 99.9,
    chapters: [
      {
        id: 1,
        title: '第一章：React基础',
        lessons: [
          { id: 1, title: '1.1 React简介', duration: 30 },
          { id: 2, title: '1.2 React安装与配置', duration: 45 },
          { id: 3, title: '1.3 JSX语法基础', duration: 60 },
          { id: 4, title: '1.4 组件开发基础', duration: 75 }
        ]
      },
      {
        id: 2,
        title: '第二章：React状态管理',
        lessons: [
          { id: 5, title: '2.1 useState钩子', duration: 60 },
          { id: 6, title: '2.2 useEffect钩子', duration: 90 },
          { id: 7, title: '2.3 useContext钩子', duration: 75 },
          { id: 8, title: '2.4 useReducer钩子', duration: 90 }
        ]
      },
      {
        id: 3,
        title: '第三章：React高级特性',
        lessons: [
          { id: 9, title: '3.1 React Router', duration: 120 },
          { id: 10, title: '3.2 性能优化', duration: 150 },
          { id: 11, title: '3.3 自定义钩子', duration: 90 },
          { id: 12, title: '3.4 服务器端渲染', duration: 180 }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        user: '用户1',
        avatar: 'https://via.placeholder.com/50',
        content: '课程非常好，讲解清晰，适合初学者学习。',
        rating: 5,
        createdAt: '2025-12-01'
      },
      {
        id: 2,
        user: '用户2',
        avatar: 'https://via.placeholder.com/50',
        content: '老师讲解很详细，实战案例丰富，学到了很多实用的知识。',
        rating: 4,
        createdAt: '2025-12-05'
      },
      {
        id: 3,
        user: '用户3',
        avatar: 'https://via.placeholder.com/50',
        content: '课程内容全面，从基础到高级都有覆盖，推荐给想要深入学习React的开发者。',
        rating: 5,
        createdAt: '2025-12-10'
      }
    ]
  })

  // 课程操作处理函数
  const handleBuyNow = () => {
    console.log('立即购买:', course.title)
    // 这里可以添加实际的购买逻辑
  }
  
  const handleAddToCart = () => {
    console.log('加入购物车:', course.title)
    // 这里可以添加实际的加入购物车逻辑
  }
  
  const handleFavorite = () => {
    console.log('收藏课程:', course.title)
    // 这里可以添加实际的收藏逻辑
  }
  
  // 标签页状态管理
  const [activeTab, setActiveTab] = useState('detail')
  // 章节展开/折叠状态管理
  const [expandedChapters, setExpandedChapters] = useState<{ [key: number]: boolean }>({ 1: true }) // 默认展开第一个章节
  
  // 标签页切换处理函数
  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }
  
  // 章节展开/折叠处理函数
  const handleChapterToggle = (chapterId: number) => {
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }))
  }
  
  return (
    <div className="course-detail">
      {/* 课程封面和基本信息 */}
      <motion.div 
        className="course-header" 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="cover-image">
          <img src={course.coverImage} alt={course.title} />
        </div>
        <div className="course-info">
          <div className="category-tag">{course.category}</div>
          <h1>{course.title}</h1>
          <div className="course-meta">
            <span className="duration">{course.duration} 分钟</span>
            <span className="teacher">
              <img src={course.teacher.avatar} alt={course.teacher.name} />
              {course.teacher.name}
            </span>
          </div>
          <div className="price">
            <span className="current-price">¥{course.price}</span>
          </div>
          <div className="course-actions">
            <button className="btn btn-primary" onClick={handleBuyNow}>立即购买</button>
            <button className="btn" style={{ marginLeft: '10px' }} onClick={handleAddToCart}>加入购物车</button>
            <button className="btn" style={{ marginLeft: '10px' }} onClick={handleFavorite}>收藏</button>
          </div>
        </div>
      </motion.div>

      {/* 课程内容导航 */}
      <div className="content-tabs">
        <button 
          className={`tab-btn ${activeTab === 'detail' ? 'active' : ''}`} 
          onClick={() => handleTabChange('detail')}
        >
          课程详情
        </button>
        <button 
          className={`tab-btn ${activeTab === 'chapters' ? 'active' : ''}`} 
          onClick={() => handleTabChange('chapters')}
        >
          课程目录
        </button>
        <button 
          className={`tab-btn ${activeTab === 'teacher' ? 'active' : ''}`} 
          onClick={() => handleTabChange('teacher')}
        >
          教师介绍
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`} 
          onClick={() => handleTabChange('reviews')}
        >
          学员评论
        </button>
      </div>

      {/* 课程内容 */}
      <div className="content-section">
        {/* 课程详情 */}
        <div className={`detail-content ${activeTab === 'detail' ? 'active' : ''}`}>
          <h2>课程简介</h2>
          <p>{course.description}</p>
          <h2>学习目标</h2>
          <ul>
            <li>掌握React核心概念和组件开发</li>
            <li>学会使用React Hooks进行状态管理</li>
            <li>掌握React Router实现页面路由</li>
            <li>学习React性能优化技巧</li>
            <li>掌握服务器端渲染和Next.js</li>
          </ul>
          <h2>适合人群</h2>
          <ul>
            <li>有HTML/CSS/JavaScript基础的前端开发者</li>
            <li>想要学习React框架的开发者</li>
            <li>想要提升前端开发技能的开发者</li>
            <li>想要转型为全栈开发者的开发者</li>
          </ul>
        </div>

        {/* 课程目录 */}
        <div className={`chapters-content ${activeTab === 'chapters' ? 'active' : ''}`}>
          {course.chapters.map(chapter => (
            <div key={chapter.id} className="chapter">
              <div 
                className="chapter-header" 
                onClick={() => handleChapterToggle(chapter.id)}
              >
                <h3>{chapter.title}</h3>
                <span className="lesson-count">{chapter.lessons.length} 课时</span>
              </div>
              {expandedChapters[chapter.id] && (
                <div className="lessons">
                  {chapter.lessons.map(lesson => (
                    <div key={lesson.id} className="lesson">
                      <div className="lesson-info">
                        <h4>{lesson.title}</h4>
                      </div>
                      <div className="lesson-duration">{lesson.duration} 分钟</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 教师介绍 */}
        <div className={`teacher-content ${activeTab === 'teacher' ? 'active' : ''}`}>
          <div className="teacher-profile">
            <div className="teacher-avatar-large">
              <img src={course.teacher.avatar} alt={course.teacher.name} />
            </div>
            <div className="teacher-details">
              <h2>{course.teacher.name}</h2>
              <p className="specialties">{course.teacher.specialties}</p>
              <p className="experience">{course.teacher.experience}</p>
              <p className="bio">{course.teacher.bio}</p>
            </div>
          </div>
        </div>

        {/* 学员评论 */}
        <div className={`reviews-content ${activeTab === 'reviews' ? 'active' : ''}`}>
          <div className="review-stats">
            <div className="rating-overview">
              <div className="average-rating">4.8</div>
              <div className="rating-stars">★★★★★</div>
              <div className="rating-count">3 条评论</div>
            </div>
            <div className="rating-distribution">
              <div className="rating-item">
                <span className="rating">5★</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '80%' }}></div>
                </div>
                <span className="count">2</span>
              </div>
              <div className="rating-item">
                <span className="rating">4★</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '20%' }}></div>
                </div>
                <span className="count">1</span>
              </div>
              <div className="rating-item">
                <span className="rating">3★</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '0%' }}></div>
                </div>
                <span className="count">0</span>
              </div>
              <div className="rating-item">
                <span className="rating">2★</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '0%' }}></div>
                </div>
                <span className="count">0</span>
              </div>
              <div className="rating-item">
                <span className="rating">1★</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '0%' }}></div>
                </div>
                <span className="count">0</span>
              </div>
            </div>
          </div>
          <div className="reviews-list">
            {course.reviews.map(review => (
              <div key={review.id} className="review">
                <div className="review-header">
                  <div className="user-info">
                    <img src={review.avatar} alt={review.user} />
                    <div>
                      <span className="user-name">{review.user}</span>
                      <span className="created-at">{review.createdAt}</span>
                    </div>
                  </div>
                  <div className="review-rating">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                </div>
                <div className="review-content">{review.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 样式 */}
      <style>{`
        .course-detail {
          padding: 20px 0;
        }

        /* 课程封面和基本信息 */
        .course-header {
          display: flex;
          gap: 30px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .cover-image {
          flex: 1;
          min-width: 400px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .cover-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .course-info {
          flex: 1;
          min-width: 300px;
          display: flex;
          flex-direction: column;
        }

        .category-tag {
          display: inline-block;
          background-color: var(--primary-color);
          color: white;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 10px;
          align-self: flex-start;
        }

        .course-info h1 {
          font-size: 32px;
          margin: 0 0 15px 0;
        }

        .course-meta {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .duration {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .teacher {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .teacher img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          object-fit: cover;
        }

        .price {
          margin-bottom: 20px;
        }

        .current-price {
          font-size: 32px;
          font-weight: 600;
          color: var(--danger-color);
        }

        .course-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        /* 内容导航 */
        .content-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          border-bottom: 1px solid var(--border-color);
        }

        .tab-btn {
          padding: 10px 20px;
          background-color: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          font-size: 16px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s;
        }

        .tab-btn:hover {
          color: var(--primary-color);
        }

        .tab-btn.active {
          color: var(--primary-color);
          border-bottom-color: var(--primary-color);
        }

        /* 内容区域 */
        .content-section {
          margin-bottom: 40px;
        }

        .content-section > div {
          display: none;
        }

        .content-section > div.active {
          display: block;
        }

        /* 课程详情 */
        .detail-content h2 {
          font-size: 20px;
          margin: 20px 0 10px 0;
        }

        .detail-content p {
          margin-bottom: 15px;
          line-height: 1.6;
        }

        .detail-content ul {
          margin: 15px 0;
          padding-left: 20px;
        }

        .detail-content li {
          margin-bottom: 10px;
          line-height: 1.6;
        }

        /* 课程目录 */
        .chapters-content {
          margin: 20px 0;
        }

        .chapter {
          margin-bottom: 20px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          overflow: hidden;
        }

        .chapter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 20px;
          background-color: var(--background-color);
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .chapter-header:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .chapter-header h3 {
          margin: 0;
          font-size: 18px;
        }

        .lesson-count {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .lessons {
          padding: 10px 0;
        }

        .lesson {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 20px;
          border-bottom: 1px solid var(--border-color);
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .lesson:last-child {
          border-bottom: none;
        }

        .lesson:hover {
          background-color: var(--background-color);
        }

        .lesson-info h4 {
          margin: 0;
          font-size: 16px;
          font-weight: 500;
        }

        .lesson-duration {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* 教师介绍 */
        .teacher-content {
          margin: 20px 0;
        }

        .teacher-profile {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
        }

        .teacher-avatar-large {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .teacher-avatar-large img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .teacher-details {
          flex: 1;
          min-width: 300px;
        }

        .teacher-details h2 {
          font-size: 28px;
          margin: 0 0 10px 0;
        }

        .specialties {
          font-size: 16px;
          color: var(--primary-color);
          margin-bottom: 10px;
        }

        .experience {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }

        .bio {
          line-height: 1.6;
        }

        /* 学员评论 */
        .reviews-content {
          margin: 20px 0;
        }

        .review-stats {
          display: flex;
          gap: 40px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .rating-overview {
          flex: 1;
          min-width: 200px;
        }

        .average-rating {
          font-size: 48px;
          font-weight: 600;
          color: var(--primary-color);
        }

        .rating-stars {
          font-size: 24px;
          color: #FFC107;
          margin: 10px 0;
        }

        .rating-count {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .rating-distribution {
          flex: 2;
          min-width: 300px;
        }

        .rating-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .rating {
          width: 30px;
          font-size: 14px;
        }

        .progress-bar {
          flex: 1;
          height: 8px;
          background-color: var(--border-color);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress {
          height: 100%;
          background-color: var(--primary-color);
          border-radius: 4px;
        }

        .count {
          width: 20px;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .reviews-list {
          margin-top: 30px;
        }

        .review {
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 20px;
          background-color: var(--card-background);
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15px;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .user-info img {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
        }

        .user-name {
          display: block;
          font-weight: 500;
          margin-bottom: 5px;
        }

        .created-at {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .review-rating {
          font-size: 16px;
          color: #FFC107;
        }

        .review-content {
          line-height: 1.6;
          color: var(--text-primary);
        }

        /* 响应式设计 */
        @media (max-width: 767px) {
          .course-header {
            flex-direction: column;
          }

          .cover-image {
            min-width: auto;
          }

          .course-info {
            min-width: auto;
          }

          .course-meta {
            flex-direction: column;
            align-items: flex-start;
          }

          .content-tabs {
            overflow-x: auto;
            flex-wrap: nowrap;
          }

          .tab-btn {
            white-space: nowrap;
          }

          .review-stats {
            flex-direction: column;
          }

          .rating-overview,
          .rating-distribution {
            min-width: auto;
          }
        }
      `}</style>
    </div>
  )
}

export default CourseDetail
