package com.onlinestudy.config;

import com.onlinestudy.interceptor.JwtInterceptor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Web配置
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    /**
     * 注册JWT拦截器
     * @return JWT拦截器
     */
    @Bean
    public JwtInterceptor jwtInterceptor() {
        return new JwtInterceptor();
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // 注册JWT拦截器
        registry.addInterceptor(jwtInterceptor())
                // 拦截所有路径
                .addPathPatterns("/**")
                // 排除不需要拦截的路径
                .excludePathPatterns("/**/login", "/**/wechat-login", "/app/home/**", "/swagger-ui/**", "/v3/api-docs/**");
    }
}
