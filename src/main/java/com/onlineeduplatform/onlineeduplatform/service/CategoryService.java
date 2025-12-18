package com.onlineeduplatform.onlineeduplatform.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlineeduplatform.onlineeduplatform.entity.Category;

import java.util.List;

/**
 * 课程分类服务接口
 */
public interface CategoryService extends IService<Category> {

    /**
     * 获取分类树
     * @return 分类树
     */
    List<Category> getCategoryTree();

    /**
     * 获取子分类
     * @param parentId 父分类ID
     * @return 子分类列表
     */
    List<Category> getChildCategories(Long parentId);
}
