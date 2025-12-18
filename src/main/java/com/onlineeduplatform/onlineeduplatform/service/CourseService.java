package com.onlineeduplatform.onlineeduplatform.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlineeduplatform.onlineeduplatform.entity.Course;

import java.util.List;

/**
 * 课程服务接口
 */
public interface CourseService extends IService<Course> {

    /**
     * 获取课程列表
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    List<Course> getCourseList(int page, int size);

    /**
     * 根据分类获取课程
     * @param categoryId 分类ID
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    List<Course> getCoursesByCategory(Long categoryId, int page, int size);

    /**
     * 根据教师ID获取课程
     * @param teacherId 教师ID
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    List<Course> getCoursesByTeacher(Long teacherId, int page, int size);

    /**
     * 根据ID获取课程详情
     * @param id 课程ID
     * @return 课程详情
     */
    Course getCourseDetail(Long id);

    /**
     * 搜索课程
     * @param keyword 关键词
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    List<Course> searchCourses(String keyword, int page, int size);
}
