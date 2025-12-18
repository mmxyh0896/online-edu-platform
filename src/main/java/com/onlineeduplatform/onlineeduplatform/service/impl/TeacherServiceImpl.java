package com.onlineeduplatform.onlineeduplatform.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlineeduplatform.onlineeduplatform.entity.Teacher;
import com.onlineeduplatform.onlineeduplatform.mapper.TeacherMapper;
import com.onlineeduplatform.onlineeduplatform.service.TeacherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * 教师服务实现类
 */
@Service
public class TeacherServiceImpl extends ServiceImpl<TeacherMapper, Teacher> implements TeacherService {

    @Autowired
    private TeacherMapper teacherMapper;

    @Override
    public Teacher getTeacherWithCourses(Long id) {
        // 这里需要实现关联查询课程的逻辑，暂时返回教师基本信息
        return teacherMapper.selectById(id);
    }
}
