# 家宝成长计划

从待产准备、宝宝出生，到入园和小学入学的家庭育儿网页应用。

当前版本：方案 B「温暖家庭日记」静态网页应用。站内按家宝 2025-12-26 出生、男宝宝自动定位月龄，并提供逐月重点、完整清单、真实浏览器本地记录和 WHO LMS 百分位计算。

当前视觉方向：**方案 B「温暖家庭日记」**。[打开首页](http://11.158.199.30:18920/)。

- [产品与页面详细设计](docs/PRODUCT_DESIGN_V1.md)
- [资料来源与内容维护](docs/CONTENT_SOURCES.md)
- [设计修订记录](docs/DESIGN_REVISIONS.md)
- [网页首页](previews/index.html)
- [完整逐月内容评审](previews/content-review.html)
- [本轮内容说明与核验范围](docs/CONTENT_REVIEW_V1.md)
- [图片与视觉素材说明](docs/ASSET_SOURCES.md)
- [GitHub Pages 发布说明](docs/GITHUB_PAGES.md)

在项目目录运行 `python3 -m http.server 18920 --bind 127.0.0.1 --directory previews`，打开 `http://127.0.0.1:18920/`。全部资源在本地，无第三方字体或脚本依赖。

测量、喂养、睡眠和成长记录保存在当前浏览器的本地存储；清理浏览器数据会清除记录，页面可导出 JSON 备份。尚未接入账号、跨设备同步或服务器数据库。

主页面向浏览与查找资料：每月重点、喂养、牙齿、发育、睡眠、健康、安全和疫苗分别有独立专题。记录、测量和准备事项放在次要工具入口。

本项目使用独立 Git 仓库，与上级 Agent Pipeline 的代码、账号、运行数据和发布版本分别管理。

用户已要求部署当前评审页至 `ag_machine2`，服务器环境与18920端口已核实。发布使用 Git 同步、固定提交与独立用户级Nginx，详细入口、命令和验证记录见 [开发机部署](docs/DEPLOYMENT.md)。
