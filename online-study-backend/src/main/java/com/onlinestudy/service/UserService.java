package com.onlinestudy.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.onlinestudy.entity.User;

/**
 * 用户服务接口
 */
public interface UserService extends IService<User> {

    /**
     * 用户登录
     * @param username 用户名
     * @param password 密码
     * @return 用户信息和token
     */
    java.util.Map<String, Object> login(String username, String password);

    /**
     * 根据token获取用户信息
     * @param token token
     * @return 用户信息
     */
    User getUserInfoByToken(String token);

    /**
     * 微信登录
     * @param code 微信登录临时凭证
     * @return 用户信息和token
     */
    User wechatLogin(String code);
}
