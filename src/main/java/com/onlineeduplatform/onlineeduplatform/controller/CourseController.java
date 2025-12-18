package com.onlineeduplatform.onlineeduplatform.controller;

import com.onlineeduplatform.onlineeduplatform.entity.Course;
import com.onlineeduplatform.onlineeduplatform.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 课程控制器
 */
@RestController
@RequestMapping("/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    /**
     * 获取课程列表
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    @GetMapping
    public ResponseEntity<List<Course>> getCourseList(@RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int size) {
        List<Course> courses = courseService.getCourseList(page, size);
        return ResponseEntity.ok(courses);
    }

    /**
     * 根据分类获取课程
     * @param categoryId 分类ID
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Course>> getCoursesByCategory(@PathVariable Long categoryId, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int size) {
        List<Course> courses = courseService.getCoursesByCategory(categoryId, page, size);
        return ResponseEntity.ok(courses);
    }

    /**
     * 根据教师获取课程
     * @param teacherId 教师ID
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Course>> getCoursesByTeacher(@PathVariable Long teacherId, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int size) {
        List<Course> courses = courseService.getCoursesByTeacher(teacherId, page, size);
        return ResponseEntity.ok(courses);
    }

    /**
     * 获取课程详情
     * @param id 课程ID
     * @return 课程详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseDetail(@PathVariable Long id) {
        Course course = courseService.getCourseDetail(id);
        return ResponseEntity.ok(course);
    }

    /**
     * 搜索课程
     * @param keyword 关键词
     * @param page 页码
     * @param size 每页数量
     * @return 课程列表
     */
    @GetMapping("/search")
    public ResponseEntity<List<Course>> searchCourses(@RequestParam String keyword, @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int size) {
        List<Course> courses = courseService.searchCourses(keyword, page, size);
        return ResponseEntity.ok(courses);
    }
}
