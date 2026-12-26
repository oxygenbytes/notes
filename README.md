# 技术笔记

[博客](https://oxygenbytes.github.io/) · [站点源码](https://github.com/oxygenbytes/oxygenbytes.github.io)

- posts 存放技术文章。
- leetcode 和 swordoffer 存放题解。同题的旧版页面用 editionOf 指向主版本。
- [solutions](solutions/) 保留各语言的原始源码和正文版本，每个实现上方均有独立链接。
- [visualizations](visualizations/) 保存每题的配置、示例和静态步骤。
- [algorithms](algorithms/) 负责解析输入、执行算法并生成可回放的步骤与说明。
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

## 维护题解

使用 Node.js 24，在本仓库执行一次 `npm ci --ignore-scripts`。整理题解、同步源码和运行推演测试都可以在本仓库独立完成。

| 操作 | 命令 |
| --- | --- |
| 按源码更新 Markdown 中的代码 | `npm run sync` |
| 在 Mac 上持续监听 solutions 目录 | `npm run watch` |
| 只检查文章、图解和引用 | `npm run check` |
| 检查内容并运行推演和同步测试 | `npm test` |

更新实现时编辑 [solutions](solutions/) 下对应的源文件。同步会覆盖正文代码块里的手工改动，保留其他文字和链接。新增实现需要先写好三级标题、源码链接和带语言的空代码块。实现与交互推演使用不同的运行环境，改变解法时请同步检查对应的推演步骤。

提交到 main 后，Check notes 会运行同步和测试。通过后若题解有变动，只提交 leetcode、swordoffer 下已跟踪的 Markdown 文件。该步骤需要仓库允许 GitHub Actions 写入 main。其他分支与拉取请求只做校验，提交前运行 `npm run sync` 即可把更新一起带上。

## 题解与分步图解

每篇题解固定五节，文章日期、旧题名和 path 保持稳定。原题改名时，在力扣链接中注明现行编号和名称。

1. 题目。放原题链接和题面，用引用块列出输入、输出、解释三段，再写范围。主要示例和图解默认输入用同一组数据，补充示例放在折叠区。
2. 解题思路。保留推导过程和踩过的坑。同题有几种写法时，写清它们的差别。
3. 交互图解。对应的 JSON 文件放在 visualizations 下。
4. 代码实现。每个实现用独立三级标题，紧跟一条指向具体文件的 GitHub 链接和一段带语言的代码。博客展开第一份，其余按标题折叠。保留历史源码及其他版本的引用。
5. 复杂度分析。分别写时间、额外空间，并说明原因。不同版本开销有差异时单独说明。

以 [第 27 题](leetcode/lc-27.md) 为例，头部的 `visualization: leetcode/27` 对应 [分步数据](visualizations/leetcode/27.json)，正文用「分步示例」链接指向该 JSON。博客构建时会用播放器替换这个链接。

每份 JSON 包含标题 title、示例条件 example、图形种类 kind 和按顺序排列的 steps。每一步写说明 caption、状态或算式 watch 和二维数组 rows，每格的 value 为字符串。kind 可以是 array（下标）、list（链表）、tree（按层排列）、matrix（矩阵）、rows（多行）、bars（柱状图）、graph（有向图）。树的空位置用 blank 占位。格子的 state 可以省略，或使用 current（当前）、kept（保留）、target（写入位置）、unused（排除）、axis（表头）、blank（空位）。above 和 below 放指针名，arrow 的两个下标依次表示第一行的起点和终点。

- [编辑距离](visualizations/leetcode/72.json) 用表头标出行列，current 标记正在填的格子，kept 标记依赖项。
- [接雨水](visualizations/leetcode/42.json) 的各列用 value 表示柱高，water 表示额外水深。柱状图另可用 region 标出矩形，三个数分别为左边界、右边界、高度。第 i 列的左右边界为 i 和 i+1。
- [课程表](visualizations/leetcode/207.json) 按行排列节点，edges 写成起点与终点的下标对。节点下标按从上到下、从左到右的顺序从 0 开始编号。
- [跳跃游戏](visualizations/leetcode/55.json) 用第一步的第一行作为初始数组。`simulation.type` 为 `track`，`algorithm` 为 [jumps](algorithms/tracks/jumps.ts)，`pivot` 是对照下标，`alternate` 是一键切换的值，`examples` 按题干顺序列出示例数组。每组可放 1～12 个整数，取值范围为 0～100000。播放器根据输入重新计算每轮循环，静态步骤仍可单独阅读。

其他可编辑图解可以参考[接雨水](visualizations/leetcode/42.json)和[编辑距离](visualizations/leetcode/72.json)。`simulation.type` 填 `algorithm`，`group` 和 `algorithm` 对应 [groups](algorithms/groups/) 下的模块文件名和导出的实现名称。`fields` 是参数名列表，`variants` 依次放原例和对照两组实参，顺序、类型都要和实现一致。`question` 用一句话点出值得观察的变化。数组直接写 JSON 数组，树用层序数组和 null 占位，矩阵用二维数组。

### 增加一种推演

对于常规图解，在 `algorithms/groups/<group>.mjs` 的 `algorithms` 中增加函数，或者新建一个组。函数按 `fields` 的顺序接收参数，最后一个参数是记录函数 `step`。调用 `step(说明, 变量, ...图形)` 记录当前状态，最后返回计算结果。[model.mjs](algorithms/model.mjs) 提供图形和记录工具，[input.mjs](algorithms/input.mjs) 负责输入解析、提示和编辑限制。

对于区间图解，在 `algorithms/tracks/<algorithm>.ts` 导出 `parse` 和 `simulate`。按照 [区间图解接口](algorithms/track.ts) 给出光标、边界、弧线端点、计算过程和说明。静态示例、可编辑范围、变更下标和算式标题由 JSON 提供。

在 [tests](tests/) 补上关键分支的测试。博客构建时自动发现新模块，同类图解无需在站点添加注册项。
