package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.Course;
import com.onlinestudy.mapper.CourseMapper;
import com.onlinestudy.service.CourseService;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

/**
 * 课程服务实现类
 */
@Service
public class CourseServiceImpl extends ServiceImpl<CourseMapper, Course> implements CourseService {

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
    @Override
    public List<Course> getCourseList(Integer page, Integer pageSize, String title, Long subjectId, String grade, String type, String sort) {
        QueryWrapper<Course> queryWrapper = new QueryWrapper<>();
        if (title != null && !title.isEmpty()) {
            queryWrapper.like("title", title);
        }
        if (subjectId != null) {
            queryWrapper.eq("subject_id", subjectId);
        }
        if (grade != null && !grade.isEmpty()) {
            queryWrapper.eq("grade", grade);
        }
        if (type != null && !type.isEmpty()) {
            queryWrapper.eq("type", type);
        }
        // TODO: 实现排序和分页
        return this.list(queryWrapper);
    }

    /**
     * 获取课程详情
     * @param id 课程ID
     * @return 课程详情
     */
    @Override
    public Course getCourseDetail(Long id) {
        return this.getById(id);
    }

    /**
     * 添加课程
     * @param course 课程信息
     * @return 课程信息
     */
    @Override
    public Course addCourse(Course course) {
        // 设置默认值
        if (course.getCover() == null) {
            course.setCover("/default-course-cover.jpg");
        }
        if (course.getPrice() == null) {
            course.setPrice(new BigDecimal(0));
        }
        if (course.gettPrice() == null) {
            course.settPrice(course.getPrice());
        }
        if (course.getStudents() == null) {
            course.setStudents(0);
        }
        if (course.getLessons() == null) {
            course.setLessons(0);
        }
        if (course.getRating() == null) {
            course.setRating(new BigDecimal(0));
        }
        if (course.getDeleted() == null) {
            course.setDeleted(0);
        }
        // 设置默认年级和学科（如果未提供）
        if (course.getGrade() == null) {
            course.setGrade("未知");
        }
        if (course.getSubjectId() == null) {
            course.setSubjectId(1L); // 默认使用第一个学科（语文）
        }
        this.save(course);
        return course;
    }

    /**
     * 更新课程
     * @param course 课程信息
     * @return 课程信息
     */
    @Override
    public Course updateCourse(Course course) {
        this.updateById(course);
        return course;
    }

    /**
     * 删除课程
     * @param id 课程ID
     * @return 是否删除成功
     */
    @Override
    public boolean deleteCourse(Long id) {
        return this.removeById(id);
    }

    /**
     * 购买课程
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 订单信息
     */
    @Override
    public String buyCourse(Long courseId, Long userId) {
        // TODO: 实现购买课程逻辑
        return null;
    }

    /**
     * 检查课程是否已购买
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 是否已购买
     */
    @Override
    public boolean checkCoursePurchase(Long courseId, Long userId) {
        // TODO: 实现检查课程是否已购买逻辑
        return false;
    }

    /**
     * 获取推荐课程列表
     * @return 推荐课程列表
     */
    @Override
    public List<Course> getRecommendedCourses() {
        // TODO: 实现获取推荐课程列表逻辑
        return null;
    }

    /**
     * 获取热门课程列表
     * @return 热门课程列表
     */
    @Override
    public List<Course> getHotCourses() {
        // TODO: 实现获取热门课程列表逻辑
        return null;
    }
}
