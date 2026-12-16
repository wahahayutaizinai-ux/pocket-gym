# 随身练

[打开训练计划](https://wahahayutaizinai-ux.github.io/pocket-gym/)

手机浏览器菜单或分享面板中选择“添加到主屏幕”。首次联网打开后等资源缓存完成，再离线使用。切换健身房 / 徒手，点日期查看安排，点动作查看要点，点圆圈打卡。打卡保存在本机，不跨设备同步。

## 固定周与自定义循环

首页点右侧「•••」里的「计划模式与循环」打开模式菜单。原有计划按固定周读取，仍可使用多周轮换。可把当前周复制为独立循环，原计划保持不变。通过顶部下拉框切换计划。

自定义循环可排 1–30 天。在编辑器选择 Day，设置主题和目标肌群，添加动作即为训练日，空白为休息日。可移动整天调整长期顺序。每份循环独立保存轮次和进度。

- 自然日期按本地日历每天推进，错过的日期不会自动打卡。提前完成后显示下一天的安排，届时开放，也可提前开始。
- 完成后推进会等待最后一项打卡，休息日点「结束休息日」。最后一天结束后自动换轮。误触最后一项后可立即撤销。
- 「调整训练」可临时休息、顺延一天、跳过或提前训练。当前训练已开放时，提前训练会与本轮后续训练日交换位置。
- 「统计」里的「打卡日历」按自然周、自然月汇总所有计划。循环计划还可查看当前计划的历轮记录。新打卡以实际打卡日期为准，旧记录只能沿用原计划日期。一天多次打卡算一个训练日。

## 逐组训练与报告

训练页可左右滑动日期，查看安排。点「开始训练」记录每组重量和实际次数。动作的次数是范围时，输入实际完成次数才能准确计入容量。重量留空为自重。容量只计算明确的重量与数字次数，计时动作和文字描述不折算。首页时间按计时目标或每组 45 秒加组间休息估算。

自动休息可在「我的」关闭。暂停会冻结训练和休息计时，刷新可恢复。结束时保存已完成的组，所有组都打卡的动作才算完成。报告中的 PR 按历史最高单组重量判断。点「生成分享海报」可保存 PNG，不会自动发送。快捷打卡没有实际组数据，统计中不会补造训练时长或重量。

历史记录保留在原 pg-history-v2 中，新增 live 和 reports 字段。偏好和收藏使用 pg-prefs。老用户无需导入或清除数据。Inter 字体许可证见 Inter-LICENSE.txt。

## 编辑和分享

点「编辑」切换星期，增删或移动动作，设置组数、次数或时长、重量和休息秒数。点「保存计划」生效。编辑默认计划会创建副本。用顶部下拉框切换个人计划，用「•••」新建、复制、删除、切回默认或导入导出。单日最多 30 个动作。

点「分享」复制链接。收到链接的人先预览，点「保存为我的计划」后可独立编辑。链接包含当前计划里的重量和备注，拿到链接的人都能看到。不包含其他计划或打卡。若聊天软件截断链接，改发导出的 JSON 文件。

计划仅保存在本机当前浏览器，清除网站数据会丢失。换手机或换浏览器前请逐份导出计划，导出不包含打卡。没有账号和云同步。

## 多周循环

在「•••」中点「设置多周循环」，按周选择已保存的计划，最多 12 周。点「本周从第 1 周开始」，以后每周一自动切换，循环到最后一周会自动回到第一周，跨月不重置。切换查看别的计划后可以点「返回本周」。如果要恢复旧徒手计划，在「•••」中选择恢复原版副本。

## 动作和演示

健身房 54 个动作，徒手 10 个。训练计划、动作库和添加页共用动作演示。16 个动作优先加载 `gifs/编号-v2.webp`，每张保留原始 30 帧，每帧 100 毫秒。肌肉高亮仅作示意。原始文件见[动图备份](backup/exercises/)，网页无需下载这些备份。另 48 个动作采用参考同一视觉风格生成的 `gifs/编号-poses.webp`。其中 47 个为分步循环示意，前臂平板支撑使用静态姿势。AI 绘制的肢体、器械与肌肉高亮可能有偏差。点「看真人」切换到原版 GIF，点「看示意」切回。示意加载失败时自动使用真人 GIF。点击暂停可定格，点击播放恢复。主练和辅助提示用于了解发力部位，不代表增肌幅度。自定义动作和部分旧版动作没有配图。首次查看需联网，已加载的 GIF 可由浏览器缓存。

## 在其他电脑维护

实际发布分支为 gh-pages。日常修改个人计划请用网页编辑器。修改网站默认安排时，健身房训练周在 gym.js 的 gymWeek，新版徒手训练周在 index.html 的 week.splice，原版在 plan.js。index.html 的 records 每行依次为图片编号、部位、主练、辅助、动作名、可选要点、可选组次。带要点的行会追加到健身房列表，其他行匹配已有动作名。图片放在 gifs/编号.gif。请保留已使用的动作顺序，避免影响按编号引用的默认计划。仓库和历史提交公开，不要上传个人资料。

## 示范素材

真人动作图来自 [Free Exercise DB](https://github.com/yuhonas/free-exercise-db)，按[项目许可](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE)使用。将各动作两张示范图制成 300 × 200 循环 GIF，每帧 1.25 秒。下列编号对应本地 GIF。

- 858 · 有氧 · [跑步机快走](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Walking_Treadmill)
- 463 · 胸部 · [坐姿器械推胸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Machine_Bench_Press)
- 223 · 胸部 · [哑铃卧推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Bench_Press)
- 427 · 肩部 · [坐姿器械推肩](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Leverage_Shoulder_Press)
- 674 · 肩部 · [哑铃侧平举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Side_Lateral_Raise)
- 839 · 三头 · [绳索下压](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Triceps_Pushdown_-_Rope_Attachment)
- 871 · 背部 · [高位下拉](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Wide-Grip_Lat_Pulldown)
- 634 · 背部 · [坐姿绳索划船](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Seated_Cable_Rows)
- 490 · 背部 · [单臂哑铃划船](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/One-Arm_Dumbbell_Row)
- 128 · 肩部 · [站姿绳索后束划船](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Cable_Rope_Rear-Delt_Rows)
- 225 · 二头 · [哑铃弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Bicep_Curl)
- 419 · 腿部 · [器械腿举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Leg_Press)
- 800 · 腿部 · [哑铃直腿硬拉](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Stiff-Legged_Dumbbell_Deadlift)
- 652 · 腿部 · [坐姿腿弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Seated_Leg_Curl)
- 417 · 腿部 · [坐姿腿屈伸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Leg_Extensions)
- 304 · 腿部 · [哑铃高脚杯深蹲](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Goblet_Squat)
- 261 · 有氧 · [椭圆机](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Elliptical_Trainer)
- 44 · 胸部 · [杠铃卧推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Barbell_Bench_Press_-_Medium_Grip)
- 45 · 二头 · [杠铃弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Barbell_Curl)
- 311 · 二头 · [哑铃锤式弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Hammer_Curls)
- 346 · 胸部 · [上斜哑铃卧推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Incline_Dumbbell_Press)
- 199 · 胸部 · [下斜哑铃卧推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Decline_Dumbbell_Bench_Press)
- 228 · 胸部 · [平板哑铃飞鸟](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Flyes)
- 80 · 背部 · [杠铃俯身划船](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Bent_Over_Barbell_Row)
- 804 · 背部 · [绳索直臂下压](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Straight-Arm_Pulldown)
- 85 · 背部 · [双哑铃俯身划船](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Bent_Over_Two-Dumbbell_Row)
- 245 · 肩部 · [坐姿哑铃推肩](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Shoulder_Press)
- 292 · 肩部 · [哑铃前平举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Front_Dumbbell_Raise)
- 596 · 肩部 · [哑铃反向飞鸟](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Reverse_Flyes)
- 755 · 二头 · [绳索弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Standing_Biceps_Cable_Curl)
- 182 · 二头 · [哑铃集中弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Concentration_Curls)
- 561 · 二头 · [曲杠牧师凳弯举](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Preacher_Curl)
- 127 · 三头 · [绳索过顶臂屈伸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Cable_Rope_Overhead_Triceps_Extension)
- 835 · 三头 · [哑铃俯身臂屈伸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Tricep_Dumbbell_Kickback)
- 255 · 三头 · [曲杠仰卧臂屈伸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/EZ-Bar_Skullcrusher)
- 172 · 三头 · [窄握杠铃卧推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Close-Grip_Barbell_Bench_Press)
- 467 · 三头 · [器械臂屈伸](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Machine_Triceps_Extension)
- 49 · 臀部 · [杠铃臀桥](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Barbell_Glute_Bridge)
- 52 · 臀部 · [杠铃臀推](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Barbell_Hip_Thrust)
- 828 · 臀部 · [器械髋外展](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Thigh_Abductor)
- 512 · 臀部 · [绳索后踢腿](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/One-Legged_Cable_Kickback)
- 250 · 臀部 · [哑铃登阶](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Step_Ups)
- 241 · 臀部 · [哑铃反向箭步蹲](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Rear_Lunge)
- 636 · 腿部 · [器械坐姿提踵](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Seated_Calf_Raise)
- 113 · 核心 · [绳索跪姿卷腹](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Cable_Crunch)
- 321 · 核心 · [悬垂举腿](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Hanging_Leg_Raise)
- 247 · 核心 · [哑铃体侧屈](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dumbbell_Side_Bend)
- 3 · 核心 · [跪姿健腹轮](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Ab_Roller)
- 760 · 核心 · [绳索伐木](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Standing_Cable_Wood_Chop)
- 275 · 核心 · [平凳仰卧举腿](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Flat_Bench_Lying_Leg_Raise)
- 89 · 有氧 · [固定单车](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Bicycling_Stationary)
- 619 · 有氧 · [划船机](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Rowing_Stationary)
- 749 · 有氧 · [登阶机](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Stairmaster)
- 615 · 有氧 · [跳绳](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Rope_Jumping)
- 95 · 腿部 · [徒手深蹲](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Bodyweight_Squat)
- 109 · 臀部 · [臀桥](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Butt_Lift_Bridge)
- 193 · 核心 · [死虫式](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Dead_Bug)
- 546 · 核心 · [前臂平板支撑](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Plank)
- 575 · 胸部 · [标准俯卧撑](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Pushups)
- 7 · 核心 · [仰卧单车卷腹](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Air_Bike)
- 190 · 核心 · [仰卧卷腹](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Crunches)
- 475 · 核心 · [登山跑](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Mountain_Climbers)
- 694 · 臀部 · [单腿臀桥](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Single_Leg_Glute_Bridge)
- 595 · 核心 · [反向卷腹](https://github.com/yuhonas/free-exercise-db/tree/main/exercises/Reverse_Crunch)