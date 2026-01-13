package com.onlinestudy.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.onlinestudy.entity.Chapter;
import com.onlinestudy.service.ChapterService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 章节控制器
 */
@RestController
@RequestMapping("/api/chapters")
public class ChapterController {

    @Autowired
    private ChapterService chapterService;

    /**
     * 获取章节列表
     * @param courseId 课程ID
     * @return 章节列表
     */
    @GetMapping
    public Result<List<Chapter>> getChapters(@RequestParam("courseId") Long courseId) {
        List<Chapter> chapters = chapterService.getChaptersByCourseId(courseId);
        return Result.success(chapters);
    }

    /**
     * 获取章节详情
     * @param id 章节ID
     * @return 章节详情
     */
    @GetMapping("/{id}")
    public Result<Chapter> getChapterDetail(@PathVariable("id") Long id) {
        Chapter chapter = chapterService.getChapterDetail(id);
        if (chapter == null) {
            return Result.fail("章节不存在");
        }
        return Result.success(chapter);
    }

    /**
     * 添加章节
     * @param chapter 章节信息
     * @return 添加结果
     */
    @PostMapping
    public Result<Boolean> addChapter(@RequestBody Chapter chapter) {
        boolean success = chapterService.save(chapter);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("添加章节失败");
        }
    }

    /**
     * 更新章节
     * @param id 章节ID
     * @param chapter 章节信息
     * @return 更新结果
     */
    @PutMapping("/{id}")
    public Result<Boolean> updateChapter(@PathVariable("id") Long id, @RequestBody Chapter chapter) {
        chapter.setId(id);
        boolean success = chapterService.updateById(chapter);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("更新章节失败");
        }
    }

    /**
     * 删除章节
     * @param id 章节ID
     * @return 删除结果
     */
    @DeleteMapping("/{id}")
    public Result<Boolean> deleteChapter(@PathVariable("id") Long id) {
        boolean success = chapterService.removeById(id);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("删除章节失败");
        }
    }
}
