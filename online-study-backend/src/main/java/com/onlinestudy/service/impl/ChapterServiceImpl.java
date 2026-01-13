package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.Chapter;
import com.onlinestudy.mapper.ChapterMapper;
import com.onlinestudy.service.ChapterService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 章节服务实现类
 */
@Service
public class ChapterServiceImpl extends ServiceImpl<ChapterMapper, Chapter> implements ChapterService {

    /**
     * 根据课程ID获取章节列表
     * @param courseId 课程ID
     * @return 章节列表
     */
    @Override
    public List<Chapter> getChaptersByCourseId(Long courseId) {
        QueryWrapper<Chapter> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("course_id", courseId);
        queryWrapper.orderByAsc("sort");
        return this.list(queryWrapper);
    }

    /**
     * 获取章节详情
     * @param id 章节ID
     * @return 章节详情
     */
    @Override
    public Chapter getChapterDetail(Long id) {
        return this.getById(id);
    }
}
