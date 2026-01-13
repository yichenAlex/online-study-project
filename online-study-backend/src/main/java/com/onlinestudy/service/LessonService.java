package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.Lesson;

import java.util.List;

/**
 * 课时服务接口
 */
public interface LessonService extends IService<Lesson> {

    /**
     * 根据章节ID获取课时列表
     * @param chapterId 章节ID
     * @return 课时列表
     */
    List<Lesson> getLessonsByChapterId(Long chapterId);

    /**
     * 获取课时详情
     * @param id 课时ID
     * @return 课时详情
     */
    Lesson getLessonDetail(Long id);
}
