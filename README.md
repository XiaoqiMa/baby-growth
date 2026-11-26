# 小芽成长（暂定名）

从待产准备、宝宝出生，到入园和小学入学的家庭育儿网页应用。

当前阶段：**设计 v1，等待用户评审**。本轮仅建立项目目录、设计文档和本地 Git 仓库；HTML 预览、应用开发和服务器部署在方案确认后推进。

- [产品与页面详细设计](docs/PRODUCT_DESIGN_V1.md)
- [资料来源与内容维护](docs/CONTENT_SOURCES.md)

本项目使用独立 Git 仓库，与上级 Agent Pipeline 的代码、账号、运行数据和发布版本分别管理。

后续部署目标为 `ag_machine2`。部署方案参考上级项目的 `scripts/sync_deploy.py`、`scripts/server_deploy.py` 和 `docs/DELIVERY.md`，采用 Git 同步、固定提交发布、独立服务目录及数据目录。当前未连接服务器、未确定端口、未部署。
