package com.onlinestudy.controller;

import com.onlinestudy.entity.Course;
import com.onlinestudy.entity.Subject;
import com.onlinestudy.service.CourseService;
import com.onlinestudy.service.SubjectService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 首页控制器
 */
@RestController
@RequestMapping("/app/home")
public class HomeController {

    @Autowired
    private CourseService courseService;

    @Autowired
    private SubjectService subjectService;

    /**
     * 获取轮播图列表
     * @return 响应结果
     */
    @GetMapping("/banners")
    public Result<?> getBanners() {
        // TODO: 实现获取轮播图列表逻辑
        return Result.success(null);
    }

    /**
     * 获取导航菜单列表
     * @return 响应结果
     */
    @GetMapping("/nav-icons")
    public Result<?> getNavIcons() {
        // TODO: 实现获取导航菜单列表逻辑
        return Result.success(null);
    }

    /**
     * 获取推荐课程列表
     * @return 响应结果
     */
    @GetMapping("/recommended-courses")
    public Result<?> getRecommendedCourses() {
        List<Course> recommendedCourses = courseService.getRecommendedCourses();
        return Result.success(recommendedCourses);
    }

    /**
     * 获取热门课程列表
     * @return 响应结果
     */
    @GetMapping("/hot-courses")
    public Result<?> getHotCourses() {
        List<Course> hotCourses = courseService.getHotCourses();
        return Result.success(hotCourses);
    }

    /**
     * 获取学科分类列表
     * @return 响应结果
     */
    @GetMapping("/subjects")
    public Result<?> getSubjects() {
        List<Subject> subjects = subjectService.getSubjectList();
        return Result.success(subjects);
    }
}
