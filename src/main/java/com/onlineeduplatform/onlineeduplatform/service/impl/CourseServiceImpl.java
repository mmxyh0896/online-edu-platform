package com.onlineeduplatform.onlineeduplatform.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlineeduplatform.onlineeduplatform.entity.Course;
import com.onlineeduplatform.onlineeduplatform.mapper.CourseMapper;
import com.onlineeduplatform.onlineeduplatform.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 课程服务实现类
 */
@Service
public class CourseServiceImpl extends ServiceImpl<CourseMapper, Course> implements CourseService {

    @Autowired
    private CourseMapper courseMapper;

    @Override
    public List<Course> getCourseList(int page, int size) {
        Page<Course> coursePage = new Page<>(page, size);
        return courseMapper.selectPage(coursePage, null).getRecords();
    }

    @Override
    public List<Course> getCoursesByCategory(Long categoryId, int page, int size) {
        Page<Course> coursePage = new Page<>(page, size);
        QueryWrapper<Course> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("category_id", categoryId);
        return courseMapper.selectPage(coursePage, queryWrapper).getRecords();
    }

    @Override
    public List<Course> getCoursesByTeacher(Long teacherId, int page, int size) {
        Page<Course> coursePage = new Page<>(page, size);
        QueryWrapper<Course> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("teacher_id", teacherId);
        return courseMapper.selectPage(coursePage, queryWrapper).getRecords();
    }

    @Override
    public Course getCourseDetail(Long id) {
        // 这里需要实现关联查询教师和分类的逻辑，暂时返回课程基本信息
        return courseMapper.selectById(id);
    }

    @Override
    public List<Course> searchCourses(String keyword, int page, int size) {
        Page<Course> coursePage = new Page<>(page, size);
        QueryWrapper<Course> queryWrapper = new QueryWrapper<>();
        queryWrapper.like("title", keyword).or().like("description", keyword);
        return courseMapper.selectPage(coursePage, queryWrapper).getRecords();
    }
}
