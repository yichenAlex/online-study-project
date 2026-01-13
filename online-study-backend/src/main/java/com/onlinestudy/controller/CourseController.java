package com.onlinestudy.controller;

import com.onlinestudy.entity.Course;
import com.onlinestudy.service.CourseService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.util.UUID;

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
    
    /**
     * 上传课程封面
     * @param file 封面图片文件
     * @return 响应结果
     */
    @PostMapping("/uploadCover")
    public Result<?> uploadCover(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return Result.error(400, "上传文件不能为空");
        }
        
        // 生成唯一文件名
        String originalFilename = file.getOriginalFilename();
        String suffix = originalFilename.substring(originalFilename.lastIndexOf("."));
        String fileName = UUID.randomUUID() + suffix;
        
        // 保存文件到本地（实际项目中应该保存到云存储或指定目录）
        String filePath = "D:/uploads/course/";
        File dest = new File(filePath + fileName);
        if (!dest.getParentFile().exists()) {
            dest.getParentFile().mkdirs();
        }
        
        try {
            file.transferTo(dest);
            // 返回文件URL（实际项目中应该返回完整的访问URL）
            String fileUrl = "/uploads/course/" + fileName;
            return Result.success("fileUrl", fileUrl);
        } catch (IOException e) {
            e.printStackTrace();
            return Result.error(500, "上传失败：" + e.getMessage());
        }
    }
}
