package com.onlineeduplatform.onlineeduplatform.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

/**
 * Spring Security配置类
 * 配置安全规则，允许匿名访问首页和公共页面
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            // 允许匿名访问首页和公共页面
            .authorizeRequests()
                // 允许匿名访问静态资源
                .antMatchers("/static/**", "/assets/**").permitAll()
                // 允许匿名访问首页和公共页面
                .antMatchers("/", "/index.html", "/login", "/register").permitAll()
                // 允许匿名访问API文档
                .antMatchers("/swagger-ui.html", "/swagger-resources/**", "/v2/api-docs", "/webjars/**").permitAll()
                // 其他请求需要认证
                .anyRequest().permitAll() // 暂时允许所有请求，后续可以根据需要修改
            .and()
                // 禁用CSRF保护（对于前后端分离的应用，CSRF保护通常不是必需的）
                .csrf().disable()
                // 禁用表单登录
                .formLogin().disable()
                // 禁用HTTP基本认证
                .httpBasic().disable()
                // 禁用会话管理
                .sessionManagement().disable()
                // 禁用登出功能
                .logout().disable();
    }
}
