package com.onlinestudy.controller;

import com.onlinestudy.entity.Lesson;
import com.onlinestudy.service.LessonService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 课时控制器
 */
@RestController
@RequestMapping("/api/lessons")
public class LessonController {

    @Autowired
    private LessonService lessonService;

    /**
     * 获取课时列表
     * @param chapterId 章节ID
     * @return 课时列表
     */
    @GetMapping
    public Result<List<Lesson>> getLessons(@RequestParam("chapterId") Long chapterId) {
        List<Lesson> lessons = lessonService.getLessonsByChapterId(chapterId);
        return Result.success(lessons);
    }

    /**
     * 获取课时详情
     * @param id 课时ID
     * @return 课时详情
     */
    @GetMapping("/{id}")
    public Result<Lesson> getLessonDetail(@PathVariable("id") Long id) {
        Lesson lesson = lessonService.getLessonDetail(id);
        if (lesson == null) {
            return Result.fail("课时不存在");
        }
        return Result.success(lesson);
    }

    /**
     * 添加课时
     * @param lesson 课时信息
     * @return 添加结果
     */
    @PostMapping
    public Result<Boolean> addLesson(@RequestBody Lesson lesson) {
        boolean success = lessonService.save(lesson);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("添加课时失败");
        }
    }

    /**
     * 更新课时
     * @param id 课时ID
     * @param lesson 课时信息
     * @return 更新结果
     */
    @PutMapping("/{id}")
    public Result<Boolean> updateLesson(@PathVariable("id") Long id, @RequestBody Lesson lesson) {
        lesson.setId(id);
        boolean success = lessonService.updateById(lesson);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("更新课时失败");
        }
    }

    /**
     * 删除课时
     * @param id 课时ID
     * @return 删除结果
     */
    @DeleteMapping("/{id}")
    public Result<Boolean> deleteLesson(@PathVariable("id") Long id) {
        boolean success = lessonService.removeById(id);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("删除课时失败");
        }
    }
}
