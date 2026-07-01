@echo off
chcp 65001 >nul
echo ========================================
echo  微商城前台项目 - 启动脚本
echo ========================================
echo.

echo [1/2] 检查并安装依赖...
if not exist "node_modules" (
    echo 正在安装依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
    echo 依赖安装完成！
) else (
    echo 依赖已安装，跳过
)

echo.
echo [2/2] 启动开发服务器...
echo.
echo ========================================
echo  启动成功！
echo  访问地址: http://localhost:5174/
echo  默认账号: admin / 123456
echo  注意：请先启动后端服务（8360端口）
echo ========================================
echo.
echo 按 Ctrl+C 停止服务
echo.

call npm run dev

pause
