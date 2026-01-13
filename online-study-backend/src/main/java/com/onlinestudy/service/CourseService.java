package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.Course;

import java.util.List;

/**
 * 课程服务接口
 */
public interface CourseService extends IService<Course> {

    /**
     * 获取课程列表
     * @param page 页码
     * @param pageSize 每页条数
     * @param title 课程标题
     * @param subjectId 学科ID
     * @param grade 年级
     * @param type 课程类型
     * @param sort 排序方式
     * @return 课程列表
     */
    List<Course> getCourseList(Integer page, Integer pageSize, String title, Long subjectId, String grade, String type, String sort);

    /**
     * 获取课程详情
     * @param id 课程ID
     * @return 课程详情
     */
    Course getCourseDetail(Long id);

    /**
     * 添加课程
     * @param course 课程信息
     * @return 课程信息
     */
    Course addCourse(Course course);

    /**
     * 更新课程
     * @param course 课程信息
     * @return 课程信息
     */
    Course updateCourse(Course course);

    /**
     * 删除课程
     * @param id 课程ID
     * @return 是否删除成功
     */
    boolean deleteCourse(Long id);

    /**
     * 购买课程
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 订单信息
     */
    String buyCourse(Long courseId, Long userId);

    /**
     * 检查课程是否已购买
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 是否已购买
     */
    boolean checkCoursePurchase(Long courseId, Long userId);

    /**
     * 获取推荐课程列表
     * @return 推荐课程列表
     */
    List<Course> getRecommendedCourses();

    /**
     * 获取热门课程列表
     * @return 热门课程列表
     */
    List<Course> getHotCourses();
}
