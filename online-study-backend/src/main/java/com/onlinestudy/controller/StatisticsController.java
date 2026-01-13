package com.onlinestudy.controller;

import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 统计数据控制器
 */
@RestController
@RequestMapping("/admin/statistics")
public class StatisticsController {

    /**
     * 获取学习数据统计
     * @param dateRange 时间范围（7-近7天，30-近30天，90-近90天）
     * @return 响应结果
     */
    @GetMapping("/learning")
    public Result<?> getLearningStatistics(@RequestParam(required = false) Integer dateRange) {
        // TODO: 实现获取学习数据统计逻辑
        return Result.success(null);
    }

    /**
     * 获取销售数据统计
     * @param dateRange 时间范围（7-近7天，30-近30天，90-近90天）
     * @return 响应结果
     */
    @GetMapping("/sales")
    public Result<?> getSalesStatistics(@RequestParam(required = false) Integer dateRange) {
        // TODO: 实现获取销售数据统计逻辑
        return Result.success(null);
    }
}
