# 家宝成长计划

从待产准备、宝宝出生，到入园和小学入学的家庭育儿网页应用。

当前阶段：**设计 v1，等待用户评审**。按用户补充要求提供三套静态 UI 风格样稿；正式应用开发和服务器部署在设计确认后推进。

当前视觉方向：用户暂选 **方案 B「温暖家庭日记」**，后续完整页面沿用该方向并继续迭代。[打开方案 B](previews/journal.html)。

- [产品与页面详细设计](docs/PRODUCT_DESIGN_V1.md)
- [资料来源与内容维护](docs/CONTENT_SOURCES.md)
- [设计修订记录与 UI 样稿说明](docs/DESIGN_REVISIONS.md)
- [UI 样稿入口](previews/index.html)

在项目目录运行 `python3 -m http.server 18920 --bind 127.0.0.1 --directory previews`，打开 `http://127.0.0.1:18920/` 查看样稿。样稿也支持直接打开 HTML 文件，全部资源在本地，无第三方字体或脚本依赖。端口如被占用可另选。

本项目使用独立 Git 仓库，与上级 Agent Pipeline 的代码、账号、运行数据和发布版本分别管理。

后续部署目标为 `ag_machine2`。部署方案参考上级项目的 `scripts/sync_deploy.py`、`scripts/server_deploy.py` 和 `docs/DELIVERY.md`，采用 Git 同步、固定提交发布、独立服务目录及数据目录。当前未连接服务器、未确定端口、未部署。
