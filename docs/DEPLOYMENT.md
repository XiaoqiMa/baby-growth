# 家宝成长计划：开发机部署

2026-11-26，用户要求将当前方案 B 和完整逐月内容评审页部署至 `ag_machine2`。

## 发布方式

通过 SSH Git 推送已提交的代码，在服务器将固定提交的 `previews/` 提取成静态发布目录，仅对外提供页面资源。用户级独立 Nginx 托管，不依赖本地电脑或 SSH 转发。部署前检查页面资源、84个月内容范围、JavaScript语法和Nginx配置；发布后核对 `health.json` 的提交与内容版本。保留上一版发布指针供后续回退。

服务器现状已核实：SSH alias 对应 `11.158.199.30`，用户目录 `/home/maxiaoqi.mxq`，Python 3.11.7、Node及 `/usr/sbin/nginx` 可用。新服务目录 `/home/maxiaoqi.mxq/services/baby-growth`，18920端口已检查未占用，启动前再次检查。

```sh
python3 scripts/sync_deploy.py --host ag_machine2 \
  --root /home/maxiaoqi.mxq/services/baby-growth \
  --bind 11.158.199.30 --port 18920
```

页面入口：

- 方案B：`http://11.158.199.30:18920/journal.html`
- 完整内容：`http://11.158.199.30:18920/content-review.html`
- 版本检查：`http://11.158.199.30:18920/health.json`

管理自己的Nginx：

```sh
ssh ag_machine2 python3 /home/maxiaoqi.mxq/services/baby-growth/manage.py status
```

支持 `validate|start|reload|stop|status`，发布脚本合并本服务的 `@reboot` 项并保留其他用户任务。配置开机启动不等于实际重启服务器验证。

## Logo

用户提供的 `parenting_app_logo_v3_1795681488223.jpg` 已查看并接入。原图位于 `/Users/xiaoqi/.gemini/antigravity/brain/ce83d783-f4ab-4d44-b558-85f406d73751/`；项目保存原图为 `previews/assets/jiabao-logo.jpg`，不修改图像，用页面布局调整留白与显示比例。双手/怀抱与新芽的构图、杏橙和灰绿适合方案B的家庭日记方向。

本次发布的是内容评审与演示页面，不存储真实儿童资料，不包含数据库或个体医疗计算。
