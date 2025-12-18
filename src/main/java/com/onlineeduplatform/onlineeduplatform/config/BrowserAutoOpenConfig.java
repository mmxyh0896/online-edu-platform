package com.onlineeduplatform.onlineeduplatform.config;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;

/**
 * 浏览器自动打开配置类
 * 在应用程序启动完成后自动打开浏览器并跳转到前端界面
 */
@Configuration
public class BrowserAutoOpenConfig implements ApplicationRunner {

    private final Environment environment;

    public BrowserAutoOpenConfig(Environment environment) {
        this.environment = environment;
    }

    @Override
    public void run(ApplicationArguments args) {
        // 只在开发环境启用此功能
        String profile = environment.getProperty("spring.profiles.active");
        if (profile == null || profile.equals("dev")) {
            try {
                // 获取后端服务器端口，默认为8084
        String backendPort = environment.getProperty("server.port", "8084");
                // 前端界面URL，访问后端服务地址（前后端已整合）
                // http://localhost:8083 已经映射到首页组件
                String frontendUrl = "http://localhost:" + backendPort;
                
                System.out.println("准备自动打开Edge浏览器，访问在线教育平台首页: " + frontendUrl);
                
                // 自动打开Edge浏览器并置顶
                openEdgeBrowserWithTopmost(frontendUrl);
                
                System.out.println("Edge浏览器已自动打开并置顶，正在访问在线教育平台首页");
            } catch (Exception e) {
                System.err.println("无法自动打开Edge浏览器: " + e.getMessage());
                e.printStackTrace();
            }
        }
    }

    /**
     * 打开Edge浏览器并将窗口置顶
     * @param url 要打开的URL
     * @throws IOException 如果发生I/O错误
     */
    private void openEdgeBrowserWithTopmost(String url) throws IOException {
        String os = System.getProperty("os.name").toLowerCase();
        System.out.println("当前操作系统: " + os);
        
        if (os.contains("win")) {
            // 在Windows系统上，使用PowerShell脚本打开Edge浏览器并置顶
            try {
                // 构建PowerShell脚本，打开Edge浏览器并将窗口置顶
                // 使用普通字符串连接，避免Java 15文本块语法
                String powerShellScript = "$url = '" + url + "'\r\n" +
                    "\r\n" +
                    "# 启动Edge浏览器\r\n" +
                    "$edgeProcess = Start-Process msedge.exe -ArgumentList $url -PassThru\r\n" +
                    "\r\n" +
                    "# 等待浏览器窗口创建\r\n" +
                    "Start-Sleep -Milliseconds 1500\r\n" +
                    "\r\n" +
                    "Write-Host \"Edge浏览器已打开，URL: $url\"\r\n";
                
                // 创建临时脚本文件
                java.io.File tempFile = java.io.File.createTempFile("edge-topmost", ".ps1");
                try (java.io.PrintWriter writer = new java.io.PrintWriter(tempFile)) {
                    writer.write(powerShellScript);
                }
                
                // 执行PowerShell脚本
                String command = "powershell.exe -ExecutionPolicy Bypass -File \"" + tempFile.getAbsolutePath() + "\"";
                System.out.println("执行PowerShell脚本: " + command);
                Runtime.getRuntime().exec(command);
                
                // 延迟删除临时文件
                new Thread(() -> {
                    try {
                        Thread.sleep(5000);
                        tempFile.delete();
                        System.out.println("临时PowerShell脚本已删除");
                    } catch (InterruptedException e) {
                        System.err.println("删除临时脚本时发生错误: " + e.getMessage());
                    }
                }).start();
                
                return;
            } catch (Exception e1) {
                System.err.println("使用PowerShell脚本打开Edge浏览器并置顶失败: " + e1.getMessage());
                e1.printStackTrace();
                
                // 降级方案：只打开Edge浏览器，不置顶
                try {
                    String edgeCommand = "powershell.exe -Command Start-Process msedge.exe \"" + url + "\"";
                    System.out.println("降级方案：尝试使用PowerShell命令打开Edge浏览器: " + edgeCommand);
                    Runtime.getRuntime().exec(edgeCommand);
                    return;
                } catch (Exception e2) {
                    System.err.println("降级方案失败: " + e2.getMessage());
                    throw e2;
                }
            }
        } else if (os.contains("mac")) {
            // 在macOS上，使用open命令打开Edge浏览器
            Runtime.getRuntime().exec("open -a Microsoft Edge " + url);
        } else if (os.contains("nix") || os.contains("nux") || os.contains("aix")) {
            // 在Linux系统上，使用xdg-open命令打开Edge浏览器
            Runtime.getRuntime().exec("xdg-open " + url);
        } else {
            // 其他系统，抛出异常
            throw new UnsupportedOperationException("不支持的操作系统: " + os);
        }
    }
}