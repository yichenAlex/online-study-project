package com.onlinestudy.controller;

import com.onlinestudy.entity.Course;
import com.onlinestudy.service.CourseService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 课程控制器
 */
@RestController
@RequestMapping("/{client}/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    /**
     * 获取课程列表
     * @param page 页码
     * @param pageSize 每页条数
     * @param title 课程标题
     * @param subjectId 学科ID
     * @param grade 年级
     * @param type 课程类型
     * @param sort 排序方式
     * @return 响应结果
     */
    @GetMapping
    public Result<?> getCourseList(@RequestParam(required = false) Integer page,
                                  @RequestParam(required = false) Integer pageSize,
                                  @RequestParam(required = false) String title,
                                  @RequestParam(required = false) Long subjectId,
                                  @RequestParam(required = false) String grade,
                                  @RequestParam(required = false) String type,
                                  @RequestParam(required = false) String sort) {
        List<Course> courseList = courseService.getCourseList(page, pageSize, title, subjectId, grade, type, sort);
        return Result.success(courseList);
    }

    /**
     * 获取课程详情
     * @param id 课程ID
     * @return 响应结果
     */
    @GetMapping("/{id}")
    public Result<?> getCourseDetail(@PathVariable Long id) {
        Course course = courseService.getCourseDetail(id);
        return Result.success(course);
    }

    /**
     * 添加课程
     * @param course 课程信息
     * @return 响应结果
     */
    @PostMapping
    public Result<?> addCourse(@RequestBody Course course) {
        Course savedCourse = courseService.addCourse(course);
        return Result.success(savedCourse);
    }

    /**
     * 更新课程
     * @param id 课程ID
     * @param course 课程信息
     * @return 响应结果
     */
    @PutMapping("/{id}")
    public Result<?> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        course.setId(id);
        Course updatedCourse = courseService.updateCourse(course);
        return Result.success(updatedCourse);
    }

    /**
     * 删除课程
     * @param id 课程ID
     * @return 响应结果
     */
    @DeleteMapping("/{id}")
    public Result<?> deleteCourse(@PathVariable Long id) {
        boolean deleted = courseService.deleteCourse(id);
        return Result.success(deleted);
    }

    /**
     * 购买课程
     * @param id 课程ID
     * @return 响应结果
     */
    @PostMapping("/{id}/buy")
    public Result<?> buyCourse(@PathVariable Long id, @RequestHeader("Authorization") String token) {
        // TODO: 从token中提取用户ID
        Long userId = 1L;
        String orderId = courseService.buyCourse(id, userId);
        return Result.success(orderId);
    }

    /**
     * 检查课程是否已购买
     * @param id 课程ID
     * @return 响应结果
     */
    @GetMapping("/{id}/check-purchase")
    public Result<?> checkCoursePurchase(@PathVariable Long id, @RequestHeader("Authorization") String token) {
        // TODO: 从token中提取用户ID
        Long userId = 1L;
        boolean isPurchased = courseService.checkCoursePurchase(id, userId);
        return Result.success(isPurchased);
    }
}
