package com.onlinestudy.entity;

import com.baomidou.mybatisplus.annotation.*;

import java.io.Serializable;
import java.util.Date;

/**
 * 课时表
 */
@TableName("lesson")
public class Lesson implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 课时ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;

    /**
     * 章节ID
     */
    private Long chapterId;

    /**
     * 课时标题
     */
    private String title;

    /**
     * 时长（如：15:30）
     */
    private String duration;

    /**
     * 视频URL
     */
    private String videoUrl;

    /**
     * 排序
     */
    private Integer sort;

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
     * 获取课时ID
     * @return 课时ID
     */
    public Long getId() {
        return id;
    }

    /**
     * 设置课时ID
     * @param id 课时ID
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * 获取章节ID
     * @return 章节ID
     */
    public Long getChapterId() {
        return chapterId;
    }

    /**
     * 设置章节ID
     * @param chapterId 章节ID
     */
    public void setChapterId(Long chapterId) {
        this.chapterId = chapterId;
    }

    /**
     * 获取课时标题
     * @return 课时标题
     */
    public String getTitle() {
        return title;
    }

    /**
     * 设置课时标题
     * @param title 课时标题
     */
    public void setTitle(String title) {
        this.title = title;
    }

    /**
     * 获取时长
     * @return 时长
     */
    public String getDuration() {
        return duration;
    }

    /**
     * 设置时长
     * @param duration 时长
     */
    public void setDuration(String duration) {
        this.duration = duration;
    }

    /**
     * 获取视频URL
     * @return 视频URL
     */
    public String getVideoUrl() {
        return videoUrl;
    }

    /**
     * 设置视频URL
     * @param videoUrl 视频URL
     */
    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    /**
     * 获取排序
     * @return 排序
     */
    public Integer getSort() {
        return sort;
    }

    /**
     * 设置排序
     * @param sort 排序
     */
    public void setSort(Integer sort) {
        this.sort = sort;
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
