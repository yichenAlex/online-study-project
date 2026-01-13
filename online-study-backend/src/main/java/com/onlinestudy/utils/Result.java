package com.onlinestudy.utils;

import com.onlinestudy.result.ResultCode;

/**
 * 统一响应结果类
 */
public class Result<T> {

    /**
     * 状态码
     */
    private Integer code;

    /**
     * 提示信息
     */
    private String message;

    /**
     * 响应数据
     */
    private T data;

    /**
     * 构造方法
     * @param code 状态码
     * @param message 提示信息
     * @param data 响应数据
     */
    private Result(Integer code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
    }

    /**
     * 成功响应
     * @param data 响应数据
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> success(T data) {
        return new Result<>(ResultCode.SUCCESS.getCode(), ResultCode.SUCCESS.getMessage(), data);
    }

    /**
     * 成功响应（无数据）
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> success() {
        return new Result<>(ResultCode.SUCCESS.getCode(), ResultCode.SUCCESS.getMessage(), null);
    }

    /**
     * 失败响应
     * @param resultCode 响应码枚举
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> fail(ResultCode resultCode) {
        return new Result<>(resultCode.getCode(), resultCode.getMessage(), null);
    }

    /**
     * 失败响应（自定义消息）
     * @param resultCode 响应码枚举
     * @param message 自定义消息
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> fail(ResultCode resultCode, String message) {
        return new Result<>(resultCode.getCode(), message, null);
    }

    /**
     * 失败响应（直接传入代码和消息）
     * @param code 状态码
     * @param message 提示信息
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> fail(Integer code, String message) {
        return new Result<>(code, message, null);
    }

    /**
     * 失败响应（简化调用）
     * @param message 提示信息
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> fail(String message) {
        return new Result<>(ResultCode.FAIL.getCode(), message, null);
    }

    /**
     * 参数错误响应
     * @param message 提示信息
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> badRequest(String message) {
        return new Result<>(ResultCode.PARAM_ERROR.getCode(), message, null);
    }

    /**
     * 未授权响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> unauthorized() {
        return new Result<>(ResultCode.UNAUTHORIZED.getCode(), ResultCode.UNAUTHORIZED.getMessage(), null);
    }

    /**
     * 拒绝访问响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> forbidden() {
        return new Result<>(ResultCode.FORBIDDEN.getCode(), ResultCode.FORBIDDEN.getMessage(), null);
    }

    /**
     * Token过期响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> tokenExpired() {
        return new Result<>(ResultCode.TOKEN_EXPIRED.getCode(), ResultCode.TOKEN_EXPIRED.getMessage(), null);
    }

    /**
     * 无效Token响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> invalidToken() {
        return new Result<>(ResultCode.TOKEN_INVALID.getCode(), ResultCode.TOKEN_INVALID.getMessage(), null);
    }

    /**
     * 账号或密码错误响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> usernameOrPasswordError() {
        return new Result<>(ResultCode.INVALID_CREDENTIALS.getCode(), ResultCode.INVALID_CREDENTIALS.getMessage(), null);
    }

    /**
     * 用户不存在响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> userNotFound() {
        return new Result<>(ResultCode.USER_NOT_FOUND.getCode(), ResultCode.USER_NOT_FOUND.getMessage(), null);
    }

    /**
     * 用户被禁用响应
     * @param <T> 数据类型
     * @return 响应结果
     */
    public static <T> Result<T> userDisabled() {
        return new Result<>(ResultCode.USER_DISABLED.getCode(), ResultCode.USER_DISABLED.getMessage(), null);
    }

    /**
     * 获取状态码
     * @return 状态码
     */
    public Integer getCode() {
        return code;
    }

    /**
     * 设置状态码
     * @param code 状态码
     */
    public void setCode(Integer code) {
        this.code = code;
    }

    /**
     * 获取提示信息
     * @return 提示信息
     */
    public String getMessage() {
        return message;
    }

    /**
     * 设置提示信息
     * @param message 提示信息
     */
    public void setMessage(String message) {
        this.message = message;
    }

    /**
     * 获取响应数据
     * @return 响应数据
     */
    public T getData() {
        return data;
    }

    /**
     * 设置响应数据
     * @param data 响应数据
     */
    public void setData(T data) {
        this.data = data;
    }
}
