package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.Order;
import com.onlinestudy.mapper.OrderMapper;
import com.onlinestudy.service.OrderService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 订单服务实现类
 */
@Service
public class OrderServiceImpl extends ServiceImpl<OrderMapper, Order> implements OrderService {

    /**
     * 获取订单列表
     * @param page 页码
     * @param pageSize 每页条数
     * @param orderNo 订单号
     * @param status 订单状态
     * @param startTime 开始时间
     * @param endTime 结束时间
     * @param userId 用户ID
     * @return 订单列表
     */
    @Override
    public List<Order> getOrderList(Integer page, Integer pageSize, String orderNo, Integer status, String startTime, String endTime, Long userId) {
        QueryWrapper<Order> queryWrapper = new QueryWrapper<>();
        if (orderNo != null && !orderNo.isEmpty()) {
            queryWrapper.eq("id", orderNo);
        }
        if (status != null) {
            queryWrapper.eq("status", status);
        }
        if (startTime != null && !startTime.isEmpty()) {
            queryWrapper.ge("create_time", startTime);
        }
        if (endTime != null && !endTime.isEmpty()) {
            queryWrapper.le("create_time", endTime);
        }
        if (userId != null) {
            queryWrapper.eq("user_id", userId);
        }
        // TODO: 实现排序和分页
        return this.list(queryWrapper);
    }

    /**
     * 获取订单详情
     * @param id 订单号
     * @return 订单详情
     */
    @Override
    public Order getOrderDetail(String id) {
        return this.getById(id);
    }

    /**
     * 更新订单状态
     * @param id 订单号
     * @param status 订单状态
     * @return 订单信息
     */
    @Override
    public Order updateOrderStatus(String id, Integer status) {
        Order order = this.getById(id);
        if (order != null) {
            order.setStatus(status);
            this.updateById(order);
        }
        return order;
    }

    /**
     * 创建订单
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 订单信息
     */
    @Override
    public Order createOrder(Long courseId, Long userId) {
        // TODO: 实现创建订单逻辑
        return null;
    }

    /**
     * 取消订单
     * @param id 订单号
     * @return 订单信息
     */
    @Override
    public Order cancelOrder(String id) {
        Order order = this.getById(id);
        if (order != null) {
            order.setStatus(3); // 3-已取消
            this.updateById(order);
        }
        return order;
    }

    /**
     * 完成订单
     * @param id 订单号
     * @return 订单信息
     */
    @Override
    public Order completeOrder(String id) {
        Order order = this.getById(id);
        if (order != null) {
            order.setStatus(4); // 4-已完成
            this.updateById(order);
        }
        return order;
    }
}
