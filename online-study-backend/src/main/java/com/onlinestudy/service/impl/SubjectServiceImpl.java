package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.Subject;
import com.onlinestudy.mapper.SubjectMapper;
import com.onlinestudy.service.SubjectService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 学科服务实现类
 */
@Service
public class SubjectServiceImpl extends ServiceImpl<SubjectMapper, Subject> implements SubjectService {

    /**
     * 获取学科列表
     * @return 学科列表
     */
    @Override
    public List<Subject> getSubjectList() {
        return this.list();
    }

    /**
     * 获取学科详情
     * @param id 学科ID
     * @return 学科详情
     */
    @Override
    public Subject getSubjectDetail(Long id) {
        return this.getById(id);
    }
}
