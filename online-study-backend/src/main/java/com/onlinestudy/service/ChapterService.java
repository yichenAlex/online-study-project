package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.Chapter;

import java.util.List;

/**
 * 章节服务接口
 */
public interface ChapterService extends IService<Chapter> {

    /**
     * 根据课程ID获取章节列表
     * @param courseId 课程ID
     * @return 章节列表
     */
    List<Chapter> getChaptersByCourseId(Long courseId);

    /**
     * 获取章节详情
     * @param id 章节ID
     * @return 章节详情
     */
    Chapter getChapterDetail(Long id);
}
