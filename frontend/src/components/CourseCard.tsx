import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface CourseCardProps {
  id: number
  title: string
  description: string
  coverImage: string
  teacher: {
    id: number
    name: string
  }
  duration: number
  price: number
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  description,
  coverImage,
  teacher,
  duration,
  price
}) => {
  return (
    <motion.div
      className="course-card"
      whileHover={{ scale: 1.03, boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)' }}
      transition={{ duration: 0.3 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <Link to={`/courses/${id}`} className="course-link">
        <div className="course-cover">
          <img src={coverImage} alt={title} />
          <div className="course-duration">{duration} 分钟</div>
        </div>
        <div className="course-content">
          <h3 className="course-title">{title}</h3>
          <p className="course-description">{description}</p>
          <div className="course-teacher">
            <Link to={`/teachers/${teacher.id}`} className="teacher-name">{teacher.name}</Link>
          </div>
          <div className="course-price">
            {price > 0 ? `¥${price}` : '免费'}
          </div>
        </div>
      </Link>
      
      {/* 组件样式 */}
      <style>{`
        .course-card {
          background-color: var(--card-background);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
          cursor: pointer;
          height: 100%;
        }
        
        .course-link {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        
        .course-cover {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        
        .course-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }
        
        .course-card:hover .course-cover img {
          transform: scale(1.1);
        }
        
        .course-duration {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background-color: rgba(0, 0, 0, 0.6);
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .course-content {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        
        .course-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0 0 10px 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .course-description {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0 0 15px 0;
          line-height: 1.5;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .course-teacher {
          margin-bottom: 10px;
        }
        
        .teacher-name {
          font-size: 14px;
          color: var(--primary-color);
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .teacher-name:hover {
          color: var(--primary-hover);
        }
        
        .course-price {
          font-size: 18px;
          font-weight: 600;
          color: var(--danger-color);
          margin-top: auto;
        }
        
        /* 响应式设计 */
        @media (max-width: 767px) {
          .course-cover {
            height: 150px;
          }
          
          .course-title {
            font-size: 16px;
          }
          
          .course-description {
            font-size: 13px;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default CourseCard
