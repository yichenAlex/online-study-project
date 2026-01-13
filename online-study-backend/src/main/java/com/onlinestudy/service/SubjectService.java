package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.Subject;

import java.util.List;

/**
 * 学科服务接口
 */
public interface SubjectService extends IService<Subject> {

    /**
     * 获取学科列表
     * @return 学科列表
     */
    List<Subject> getSubjectList();

    /**
     * 获取学科详情
     * @param id 学科ID
     * @return 学科详情
     */
    Subject getSubjectDetail(Long id);
}
