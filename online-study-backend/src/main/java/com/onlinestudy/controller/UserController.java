package com.onlinestudy.controller;

import com.onlinestudy.entity.User;
import com.onlinestudy.service.UserService;
import com.onlinestudy.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * 用户控制器
 */
@RestController
@RequestMapping("/{client}/user")
public class UserController {

    @Autowired
    private UserService userService;

    /**
     * 用户登录
     * @param user 用户信息
     * @return 响应结果
     */
    @PostMapping("/login")
    public Result<?> login(@RequestBody User user) {
        String username = user.getUsername();
        String password = user.getPassword();
        java.util.Map<String, Object> result = userService.login(username, password);
        return Result.success(result);
    }

    /**
     * 微信登录
     * @param code 微信登录临时凭证
     * @return 响应结果
     */
    @PostMapping("/wechat-login")
    public Result<?> wechatLogin(@RequestParam String code) {
        User user = userService.wechatLogin(code);
        return Result.success(user);
    }

    /**
     * 获取用户信息
     * @param token token
     * @return 响应结果
     */
    @GetMapping("/info")
    public Result<?> getUserInfo(@RequestHeader("Authorization") String token) {
        // 从token中提取用户信息
        String realToken = token.replace("Bearer ", "");
        User user = userService.getUserInfoByToken(realToken);
        return Result.success(user);
    }

    /**
     * 更新用户信息
     * @param user 用户信息
     * @return 响应结果
     */
    @PostMapping("/update")
    public Result<?> updateUserInfo(@RequestBody User user) {
        userService.updateById(user);
        return Result.success(user);
    }

    /**
     * 退出登录
     * @return 响应结果
     */
    @PostMapping("/logout")
    public Result<?> logout() {
        // TODO: 实现退出登录逻辑
        return Result.success();
    }
}
