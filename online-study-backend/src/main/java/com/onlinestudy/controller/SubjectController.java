package com.onlinestudy.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.onlinestudy.entity.Subject;
import com.onlinestudy.service.SubjectService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 学科控制器
 */
@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    @Autowired
    private SubjectService subjectService;

    /**
     * 获取学科列表
     * @return 学科列表
     */
    @GetMapping
    public Result<List<Subject>> getSubjects() {
        List<Subject> subjects = subjectService.list();
        return Result.success(subjects);
    }

    /**
     * 获取学科详情
     * @param id 学科ID
     * @return 学科详情
     */
    @GetMapping("/{id}")
    public Result<Subject> getSubjectDetail(@PathVariable("id") Long id) {
        Subject subject = subjectService.getById(id);
        if (subject == null) {
            return Result.fail("学科不存在");
        }
        return Result.success(subject);
    }

    /**
     * 添加学科
     * @param subject 学科信息
     * @return 添加结果
     */
    @PostMapping
    public Result<Boolean> addSubject(@RequestBody Subject subject) {
        boolean success = subjectService.save(subject);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("添加学科失败");
        }
    }

    /**
     * 更新学科
     * @param id 学科ID
     * @param subject 学科信息
     * @return 更新结果
     */
    @PutMapping("/{id}")
    public Result<Boolean> updateSubject(@PathVariable("id") Long id, @RequestBody Subject subject) {
        subject.setId(id);
        boolean success = subjectService.updateById(subject);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("更新学科失败");
        }
    }

    /**
     * 删除学科
     * @param id 学科ID
     * @return 删除结果
     */
    @DeleteMapping("/{id}")
    public Result<Boolean> deleteSubject(@PathVariable("id") Long id) {
        boolean success = subjectService.removeById(id);
        if (success) {
            return Result.success(true);
        } else {
            return Result.fail("删除学科失败");
        }
    }
}
