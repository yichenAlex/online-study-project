package com.onlinestudy.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.onlinestudy.entity.User;
import com.onlinestudy.exception.BusinessException;
import com.onlinestudy.mapper.UserMapper;
import com.onlinestudy.service.UserService;
import com.onlinestudy.utils.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * 用户服务实现类
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Autowired
    private JwtUtils jwtUtils;

    /**
     * 用户登录
     * @param username 用户名
     * @param password 密码
     * @return 用户信息和token
     */
    @Override
    public Map<String, Object> login(String username, String password) {
        // 根据用户名查询用户
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("username", username);
        User user = this.getOne(queryWrapper);

        // 验证用户是否存在
        if (user == null) {
            throw new BusinessException(40103, "账号或密码错误");
        }

        // 简化密码验证：直接字符串比较
        if (!password.equals(user.getPassword())) {
            throw new BusinessException(40103, "账号或密码错误");
        }

        // 验证用户状态
        if (user.getStatus() == 0) {
            throw new BusinessException(403, "账号已被禁用");
        }

        // 生成token
        String token = jwtUtils.generateToken(user.getId(), user.getUsername());
        // TODO: 将token存储到Redis

        // 返回用户信息和token
        Map<String, Object> result = new HashMap<>();
        result.put("user", user);
        result.put("token", token);
        return result;
    }

    /**
     * 根据token获取用户信息
     * @param token token
     * @return 用户信息
     */
    @Override
    public User getUserInfoByToken(String token) {
        // 从token中获取用户ID
        Long userId = jwtUtils.getUserIdFromToken(token);
        // 根据用户ID查询用户
        return this.getById(userId);
    }

    /**
     * 微信登录
     * @param code 微信登录临时凭证
     * @return 用户信息和token
     */
    @Override
    public User wechatLogin(String code) {
        // TODO: 实现微信登录逻辑
        return null;
    }
}
