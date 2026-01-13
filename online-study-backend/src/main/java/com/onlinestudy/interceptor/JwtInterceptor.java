package com.onlinestudy.interceptor;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.onlinestudy.result.ResultCode;
import com.onlinestudy.utils.JwtUtils;
import com.onlinestudy.utils.Result;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.servlet.HandlerInterceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.PrintWriter;

/**
 * JWT认证拦截器
 */
public class JwtInterceptor implements HandlerInterceptor {

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private ObjectMapper objectMapper;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 获取请求头中的Authorization
        String authorization = request.getHeader("Authorization");
        if (authorization == null || !authorization.startsWith("Bearer ")) {
            // 没有token或token格式错误
            response.setContentType("application/json;charset=UTF-8");
            PrintWriter writer = response.getWriter();
            writer.write(objectMapper.writeValueAsString(Result.fail(ResultCode.UNAUTHORIZED)));
            writer.flush();
            writer.close();
            return false;
        }

        // 提取token
        String token = authorization.replace("Bearer ", "");

        try {
            // 解析token
            Claims claims = jwtUtils.parseToken(token);
            // 检查token是否过期
            if (jwtUtils.isTokenExpired(token)) {
                response.setContentType("application/json;charset=UTF-8");
                PrintWriter writer = response.getWriter();
                writer.write(objectMapper.writeValueAsString(Result.fail(ResultCode.TOKEN_EXPIRED)));
                writer.flush();
                writer.close();
                return false;
            }

            // 将用户信息存储到请求上下文
            request.setAttribute("userId", claims.get("userId"));
            request.setAttribute("username", claims.get("username"));
            return true;
        } catch (Exception e) {
            // token无效
            response.setContentType("application/json;charset=UTF-8");
            PrintWriter writer = response.getWriter();
            writer.write(objectMapper.writeValueAsString(Result.fail(ResultCode.TOKEN_INVALID)));
            writer.flush();
            writer.close();
            return false;
        }
    }
}
