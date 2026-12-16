# 伊瑟利亚冒险页回归测试

在仓库根目录运行以下命令。需要 Node.js 和本机 Chromium，BROWSER_PATH 指向浏览器可执行文件。

```sh
npm install --no-save --package-lock=false playwright-core@1.66.0
BROWSER_PATH=/usr/bin/chromium node tests/adventure.cjs adventure
```

测试按 1280 和 390 像素宽度创建单独的浏览器上下文。页面文件来自本地 adventure 目录。外部请求会被拦截，模型、云端和联机房间使用模拟响应。测试不会操作现有玩家存档。

覆盖技能购买与职业成长、变量类型、回合和历史、行囊装备、创建角色、流式读取、备份事务回滚、长期记忆、云端快照和队伍推进。另测战报回放、重生成、回档、行动草稿、敌方血量、魔王预览与刷新恢复。包含英灵契约、神术、奥义和创建器职业技能检查。另测季度收益、跳月、家族培养、公账守恒和回档。每个宽度运行 107 项检查。任一检查失败时进程返回非零状态。
