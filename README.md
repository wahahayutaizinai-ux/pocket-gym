# 随身练

[打开训练计划](https://wahahayutaizinai-ux.github.io/pocket-gym/)

手机浏览器菜单或分享面板中选择“添加到主屏幕”。首次联网打开后等资源缓存完成，再离线使用。切换健身房 / 徒手，点日期查看安排，点动作查看要点，点圆圈打卡。打卡保存在本机，不跨设备同步。

## 在其他电脑修改

登录 GitHub，打开 [健身房计划](https://github.com/wahahayutaizinai-ux/pocket-gym/edit/gh-pages/gym.js) 或 [徒手计划](https://github.com/wahahayutaizinai-ux/pocket-gym/edit/gh-pages/plan.js)，编辑并提交到 gh-pages 分支。main 保留初始版本，修改 main 不会更新网站。动作列表每行依次为名称、部位、组次和提示。下方七行依次是周一至周日，数字对应上方动作的顺序，从 0 开始。新增动作请追加在末尾，避免改变已有编号。空数组代表休息。

例如把周一改为 `["胸部训练",[0,1,2]],` 会依次显示健身房列表中的跑步机快走、坐姿器械推胸、哑铃卧推。保留英文引号和逗号。Pages 发布后联网刷新即可。仓库和历史提交公开，请勿写入个人隐私。

纯静态站，无构建依赖。克隆后用浏览器打开 index.html 预览。离线缓存需要 HTTPS 或 localhost。