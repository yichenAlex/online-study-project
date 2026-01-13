package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.Order;

import java.util.List;

/**
 * 订单服务接口
 */
public interface OrderService extends IService<Order> {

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
    List<Order> getOrderList(Integer page, Integer pageSize, String orderNo, Integer status, String startTime, String endTime, Long userId);

    /**
     * 获取订单详情
     * @param id 订单号
     * @return 订单详情
     */
    Order getOrderDetail(String id);

    /**
     * 更新订单状态
     * @param id 订单号
     * @param status 订单状态
     * @return 订单信息
     */
    Order updateOrderStatus(String id, Integer status);

    /**
     * 创建订单
     * @param courseId 课程ID
     * @param userId 用户ID
     * @return 订单信息
     */
    Order createOrder(Long courseId, Long userId);

    /**
     * 取消订单
     * @param id 订单号
     * @return 订单信息
     */
    Order cancelOrder(String id);

    /**
     * 完成订单
     * @param id 订单号
     * @return 订单信息
     */
    Order completeOrder(String id);
}
