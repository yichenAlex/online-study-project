package com.onlinestudy.result;

/**
 * 响应码枚举类
 */
public enum ResultCode {

    // 成功
    SUCCESS(200, "操作成功"),
    
    // 失败
    FAIL(500, "操作失败"),
    
    // 认证相关
    UNAUTHORIZED(401, "未授权"),
    TOKEN_EXPIRED(40101, "令牌过期"),
    TOKEN_INVALID(40102, "令牌无效"),
    INVALID_CREDENTIALS(40103, "账号或密码错误"),
    USER_NOT_FOUND(40104, "用户不存在"),
    USER_DISABLED(403, "账号已被禁用"),
    
    // 参数相关
    PARAM_ERROR(400, "参数错误"),
    PARAM_REQUIRED(40001, "缺少必要参数"),
    
    // 业务相关
    COURSE_NOT_FOUND(40401, "课程不存在"),
    CHAPTER_NOT_FOUND(40402, "章节不存在"),
    LESSON_NOT_FOUND(40403, "课时不存在"),
    SUBJECT_NOT_FOUND(40404, "学科不存在"),
    ORDER_NOT_FOUND(40405, "订单不存在"),
    
    // 权限相关
    FORBIDDEN(40301, "没有权限"),
    
    // 系统相关
    SYSTEM_ERROR(500, "系统错误"),
    DATABASE_ERROR(50001, "数据库错误"),
    
    // 其他
    UPLOAD_ERROR(50002, "文件上传失败");
    
    private final int code;
    private final String message;
    
    ResultCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
    
    public int getCode() {
        return code;
    }
    
    public String getMessage() {
        return message;
    }
}
