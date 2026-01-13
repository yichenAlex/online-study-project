package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.Lesson;
import com.onlinestudy.mapper.LessonMapper;
import com.onlinestudy.service.LessonService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 课时服务实现类
 */
@Service
public class LessonServiceImpl extends ServiceImpl<LessonMapper, Lesson> implements LessonService {

    /**
     * 根据章节ID获取课时列表
     * @param chapterId 章节ID
     * @return 课时列表
     */
    @Override
    public List<Lesson> getLessonsByChapterId(Long chapterId) {
        QueryWrapper<Lesson> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("chapter_id", chapterId);
        queryWrapper.orderByAsc("sort");
        return this.list(queryWrapper);
    }

    /**
     * 获取课时详情
     * @param id 课时ID
     * @return 课时详情
     */
    @Override
    public Lesson getLessonDetail(Long id) {
        return this.getById(id);
    }
}
