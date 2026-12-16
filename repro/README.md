# 复现材料：六组独立校验和一项补充仿真
将研究页面 HTML 和 `repro` 文件夹放在同一级，双击 HTML，从「复现」直接下载本地包。也可在此目录直接打开各 ZIP。单独移动 HTML 时，内嵌演示仍可观看，但这些 ZIP 链接将不可用。

- `edge-v3-source.zip`：冻结的边缘提取、独立验收、六组封存计划、依赖和复跑说明。这是科学复验原版归档；不用于重建后续排版改版的网页。
- `edge-v3-holdout-static.zip`：静止液面。
- `edge-v3-holdout-dry.zip`：整支管刚体平移，管内液面仍保持水平。
- `edge-v3-holdout-wave-435.zip` / `edge-v3-holdout-wave-725.zip`：4.35 Hz / 7.25 Hz 已知波动。
- `edge-v3-holdout-wet-occlusion.zip` / `edge-v3-holdout-mark-block.zip`：液面遮挡／配准标记遮挡，本应缺测，不应补成零。
- 每组 ZIP 包含无损 `input.mkv`、`camera.json`、边缘读数 CSV 和包内哈希清单。

把源码包和六个案例 ZIP 解压到同一个**新目录**，保留原目录结构。按源码包内 `delivery/WINDOWS-v3.md` 安装依赖、从原片重新提取并跑独立验收；不要将封存答案喂给提取器。
Windows PowerShell 可用 `Get-FileHash .\*.zip -Algorithm SHA256` 对照此处涵盖八份 ZIP 的 `SHA256SUMS.txt`；Linux/macOS 可用 `shasum -a 256 -c SHA256SUMS.txt`。

通过范围仅限本组受控合成材料的液面边缘读数和遮挡拒绝；不是实机、稠密光流或奖励判别通过。未经另行批准，不发布到外部仓库。

## 第八包：补充同路径起停仿真

`matched-path-synthetic-evidence.zip` 单独解压，不覆盖上面的六组目录。按该包的 `README.md` 复验三段原片与遮挡拒读。其结果只支持这个受控合成对照，不证明旧奖励链已通过。
