package com.onlinestudy.entity;

import com.baomidou.mybatisplus.annotation.*;

import java.io.Serializable;
import java.util.Date;

/**
 * 学科表
 */
@TableName("subject")
public class Subject implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 学科ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;

    /**
     * 学科名称
     */
    private String name;

    /**
     * 学科图标
     */
    private String icon;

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
     * 获取学科ID
     * @return 学科ID
     */
    public Long getId() {
        return id;
    }

    /**
     * 设置学科ID
     * @param id 学科ID
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * 获取学科名称
     * @return 学科名称
     */
    public String getName() {
        return name;
    }

    /**
     * 设置学科名称
     * @param name 学科名称
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * 获取学科图标
     * @return 学科图标
     */
    public String getIcon() {
        return icon;
    }

    /**
     * 设置学科图标
     * @param icon 学科图标
     */
    public void setIcon(String icon) {
        this.icon = icon;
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
