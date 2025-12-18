package com.onlineeduplatform.onlineeduplatform.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlineeduplatform.onlineeduplatform.entity.Teacher;

/**
 * 教师服务接口
 */
public interface TeacherService extends IService<Teacher> {

    /**
     * 根据教师ID查询教师信息及所授课程
     * @param id 教师ID
     * @return 教师信息
     */
    Teacher getTeacherWithCourses(Long id);
}
