package com.onlineeduplatform.onlineeduplatform.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlineeduplatform.onlineeduplatform.entity.Category;
import com.onlineeduplatform.onlineeduplatform.mapper.CategoryMapper;
import com.onlineeduplatform.onlineeduplatform.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 课程分类服务实现类
 */
@Service
public class CategoryServiceImpl extends ServiceImpl<CategoryMapper, Category> implements CategoryService {

    @Autowired
    private CategoryMapper categoryMapper;

    @Override
    public List<Category> getCategoryTree() {
        // 这里需要实现分类树的构建逻辑，暂时返回所有分类
        return categoryMapper.selectList(null);
    }

    @Override
    public List<Category> getChildCategories(Long parentId) {
        QueryWrapper<Category> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("parent_id", parentId);
        return categoryMapper.selectList(queryWrapper);
    }
}
