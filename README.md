# 技术笔记

[博客](https://oxygenbytes.github.io/) · [站点源码](https://github.com/oxygenbytes/oxygenbytes.github.io)

- posts 存放技术文章。
- leetcode 和 swordoffer 存放题解。同题的旧版页面用 editionOf 指向主版本。
- [solutions](solutions/) 保留各语言的原始源码，题解末尾可直接跳转。
- thoughts/entries.json 存放摘记。date 为笔记更新时间，lines 为摘录的句子。
- assets 存放公开配图，在 Markdown 中使用 /assets/文件名 引用。

## 写一篇文章

在 posts 下创建 Markdown 文件。文件名可以调整，已公开的 path 请保留。

```markdown
---
title: 消息队列笔记
date: 2026-01-01
path: posts/systems/queues
topic: 系统、网络与工具
tags: [消息队列]
---

正文
```

这是公开仓库。私人原稿、草稿、截图中的个人信息和访问凭据请留在仓库外。提交前先检查 git diff --cached。站点定期检查 main 的新提交，也可以在站点仓库的 Actions 手动发布。
