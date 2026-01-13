package com.onlinestudy.entity;

import com.baomidou.mybatisplus.annotation.*;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

/**
 * 课程表
 */
@TableName("course")
public class Course implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 课程ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;

    /**
     * 课程标题
     */
    private String title;

    /**
     * 封面图片URL
     */
    private String cover;

    /**
     * 年级
     */
    private String grade;

    /**
     * 学科ID
     */
    private Long subjectId;

    /**
     * 课程类型（video, audio, live）
     */
    private String type;

    /**
     * 价格
     */
    private BigDecimal price;

    /**
     * 原价
     */
    private BigDecimal tPrice;

    /**
     * 讲师
     */
    private String teacher;

    /**
     * 学习人数
     */
    private Integer students;

    /**
     * 课时数
     */
    private Integer lessons;

    /**
     * 评分
     */
    private BigDecimal rating;

    /**
     * 课程描述
     */
    private String description;

    /**
     * 课程介绍（富文本）
     */
    private String intro;

    /**
     * 教师ID
     */
    private Long teacherId;

    /**
     * 创建时间
     */
    @TableField(fill = FieldFill.INSERT)
    private Date createTime;

    /**
     * 更新时间
     */
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private Date updateTime;

    /**
     * 逻辑删除（1-已删除，0-未删除）
     */
    @TableLogic
    private Integer deleted;

    /**
     * 获取课程ID
     * @return 课程ID
     */
    public Long getId() {
        return id;
    }

    /**
     * 设置课程ID
     * @param id 课程ID
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * 获取课程标题
     * @return 课程标题
     */
    public String getTitle() {
        return title;
    }

    /**
     * 设置课程标题
     * @param title 课程标题
     */
    public void setTitle(String title) {
        this.title = title;
    }

    /**
     * 获取封面图片URL
     * @return 封面图片URL
     */
    public String getCover() {
        return cover;
    }

    /**
     * 设置封面图片URL
     * @param cover 封面图片URL
     */
    public void setCover(String cover) {
        this.cover = cover;
    }

    /**
     * 获取年级
     * @return 年级
     */
    public String getGrade() {
        return grade;
    }

    /**
     * 设置年级
     * @param grade 年级
     */
    public void setGrade(String grade) {
        this.grade = grade;
    }

    /**
     * 获取学科ID
     * @return 学科ID
     */
    public Long getSubjectId() {
        return subjectId;
    }

    /**
     * 设置学科ID
     * @param subjectId 学科ID
     */
    public void setSubjectId(Long subjectId) {
        this.subjectId = subjectId;
    }

    /**
     * 获取课程类型
     * @return 课程类型
     */
    public String getType() {
        return type;
    }

    /**
     * 设置课程类型
     * @param type 课程类型
     */
    public void setType(String type) {
        this.type = type;
    }

    /**
     * 获取价格
     * @return 价格
     */
    public BigDecimal getPrice() {
        return price;
    }

    /**
     * 设置价格
     * @param price 价格
     */
    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    /**
     * 获取原价
     * @return 原价
     */
    public BigDecimal gettPrice() {
        return tPrice;
    }

    /**
     * 设置原价
     * @param tPrice 原价
     */
    public void settPrice(BigDecimal tPrice) {
        this.tPrice = tPrice;
    }

    /**
     * 获取讲师
     * @return 讲师
     */
    public String getTeacher() {
        return teacher;
    }

    /**
     * 设置讲师
     * @param teacher 讲师
     */
    public void setTeacher(String teacher) {
        this.teacher = teacher;
    }

    /**
     * 获取学习人数
     * @return 学习人数
     */
    public Integer getStudents() {
        return students;
    }

    /**
     * 设置学习人数
     * @param students 学习人数
     */
    public void setStudents(Integer students) {
        this.students = students;
    }

    /**
     * 获取课时数
     * @return 课时数
     */
    public Integer getLessons() {
        return lessons;
    }

    /**
     * 设置课时数
     * @param lessons 课时数
     */
    public void setLessons(Integer lessons) {
        this.lessons = lessons;
    }

    /**
     * 获取评分
     * @return 评分
     */
    public BigDecimal getRating() {
        return rating;
    }

    /**
     * 设置评分
     * @param rating 评分
     */
    public void setRating(BigDecimal rating) {
        this.rating = rating;
    }

    /**
     * 获取课程描述
     * @return 课程描述
     */
    public String getDescription() {
        return description;
    }

    /**
     * 设置课程描述
     * @param description 课程描述
     */
    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * 获取课程介绍
     * @return 课程介绍
     */
    public String getIntro() {
        return intro;
    }

    /**
     * 设置课程介绍
     * @param intro 课程介绍
     */
    public void setIntro(String intro) {
        this.intro = intro;
    }

    /**
     * 获取教师ID
     * @return 教师ID
     */
    public Long getTeacherId() {
        return teacherId;
    }

    /**
     * 设置教师ID
     * @param teacherId 教师ID
     */
    public void setTeacherId(Long teacherId) {
        this.teacherId = teacherId;
    }

    /**
     * 获取创建时间
     * @return 创建时间
     */
    public Date getCreateTime() {
        return createTime;
    }

    /**
     * 设置创建时间
     * @param createTime 创建时间
     */
    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    /**
     * 获取更新时间
     * @return 更新时间
     */
    public Date getUpdateTime() {
        return updateTime;
    }

    /**
     * 设置更新时间
     * @param updateTime 更新时间
     */
    public void setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
    }

    /**
     * 获取逻辑删除标记
     * @return 逻辑删除标记
     */
    public Integer getDeleted() {
        return deleted;
    }

    /**
     * 设置逻辑删除标记
     * @param deleted 逻辑删除标记
     */
    public void setDeleted(Integer deleted) {
        this.deleted = deleted;
    }
}
