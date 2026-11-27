# 通过 GitHub Pages 发布

## 当前代码目录

- 本地 GitHub 发布仓库：`/Users/xiaoqi/Desktop/Agent Pipeline/baby-growth`
- ag_machine2 源码 checkout：`/home/maxiaoqi.mxq/services/baby-growth/checkout`
- ag_machine2 Git bare 仓库：`/home/maxiaoqi.mxq/services/baby-growth/repo.git`
- ag_machine2 当前发布版本：`/home/maxiaoqi.mxq/services/baby-growth/current`
- 当前内网入口：`http://11.158.199.30:18920/`
- ag_machine2 可写 GitHub 工作副本：`/home/maxiaoqi.mxq/github/baby-growth`
- ag_machine2 同步 bare 仓库：`/home/maxiaoqi.mxq/github/baby-growth.git`
- 当前可迁移压缩包：`/home/maxiaoqi.mxq/github/baby-growth-683ccb8.tar.gz`

指定的共享目标 `/apsarapangu/disk10/zhiyou/github` 当前属于 `admin:admin`，SSH 账号没有写权限。获得该目录写权限或 ACL 后，可把上面的工作副本整体移入：

```sh
cp -a /home/maxiaoqi.mxq/github/baby-growth /apsarapangu/disk10/zhiyou/github/
```

`baby-growth` 已经是独立 Git 仓库，不需要把文件再复制到一个子目录。GitHub Pages 工作流会把 `previews/` 目录作为网站根目录发布。

## 推送到 GitHub

先在 GitHub 创建空仓库，不要勾选初始化 README；然后在本目录执行：

```sh
git remote add origin git@github.com:<你的账号>/<仓库名>.git
git push -u origin main
```

仓库名建议使用 `jiabao-growth-plan`。如果已经存在 `origin`，先检查：

```sh
git remote -v
```

不要直接覆盖指向其他仓库的 `origin`。

## 开启 GitHub Pages

1. 打开仓库的 `Settings`。
2. 进入 `Pages`。
3. 在 `Build and deployment` 中把 `Source` 选为 `GitHub Actions`。
4. 手动运行一次 `Deploy GitHub Pages`，或再推送一次 `main`。
5. 部署地址通常是 `https://<账号>.github.io/<仓库名>/`。

工作流位于 `.github/workflows/pages.yml`。发布前会检查 JavaScript 语法和 84 个月内容数据，再把 `previews/` 发布到 Pages。

## 公开范围

用户已确认可以公开宝宝出生日期 `2025-12-26`。GitHub Pages 生成的网页地址与 Git 仓库访问权限仍可能不同，公开后访问者可以看到这个日期。

推送代码和公开发布网页仍是两个动作。首次推送前只需确认目标 GitHub 账号和仓库名；作品牌页面可以公开，但不能设置为允许陌生访客修改内容。

## 数据说明

测量、喂养、睡眠、成长瞬间和部分状态保存在浏览器 `localStorage`。GitHub Pages 只托管静态文件，不会将这些个人记录上传到 GitHub。清除浏览器数据会同时清除本地记录。
