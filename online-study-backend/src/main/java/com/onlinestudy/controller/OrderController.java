package com.onlinestudy.controller;

import com.onlinestudy.entity.Order;
import com.onlinestudy.service.OrderService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 订单控制器
 */
@RestController
@RequestMapping("/{client}/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    /**
     * 获取订单列表
     * @param page 页码
     * @param pageSize 每页条数
     * @param orderNo 订单号
     * @param status 订单状态
     * @param startTime 开始时间
     * @param endTime 结束时间
     * @return 响应结果
     */
    @GetMapping
    public Result<?> getOrderList(@RequestParam(required = false) Integer page,
                                 @RequestParam(required = false) Integer pageSize,
                                 @RequestParam(required = false) String orderNo,
                                 @RequestParam(required = false) Integer status,
                                 @RequestParam(required = false) String startTime,
                                 @RequestParam(required = false) String endTime) {
        // TODO: 从token中提取用户ID
        Long userId = 1L;
        List<Order> orderList = orderService.getOrderList(page, pageSize, orderNo, status, startTime, endTime, userId);
        return Result.success(orderList);
    }

    /**
     * 获取订单详情
     * @param id 订单号
     * @return 响应结果
     */
    @GetMapping("/{id}")
    public Result<?> getOrderDetail(@PathVariable String id) {
        Order order = orderService.getOrderDetail(id);
        return Result.success(order);
    }

    /**
     * 更新订单状态
     * @param id 订单号
     * @param status 订单状态
     * @return 响应结果
     */
    @PutMapping("/{id}/status")
    public Result<?> updateOrderStatus(@PathVariable String id, @RequestParam Integer status) {
        Order order = orderService.updateOrderStatus(id, status);
        return Result.success(order);
    }
}
