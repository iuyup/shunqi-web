# 顺骐汽车服务中心官方网站（Astro 静态展示版）

> **中山市西区顺骐汽车服务中心（Shunqi Auto Service Center）** — 上汽大通新途 V80 / 大拿 V1 整车销售与新能源汽车三电/综合维修展示官网。

## 快速启动与打包

```bash
# 安装依赖
npm install

# 本地开发预览（默认 http://localhost:4321）
npm run dev

# 生产构建（输出静态文件至 dist/ 目录）
npm run build
```

## 待补充信息（只需改一个文件）

打开 [`src/data/site.ts`](./src/data/site.ts) 填写即可全站生效：
- `salesPhone`：销售咨询电话
- `servicePhone`：维修 / 三电专线电话
- `businessHours`：营业时间
- `wechatId` / `wechatQrImage`：客服微信号或二维码路径（图片放 `public/images/`）
- `promoVideoUrl`：首页视频弹窗视频路径（MP4 放 `public/videos/`）
- `icpNumber`：备案号

## 替换门店实拍图片

直接覆盖 `public/images/` 下的同名文件（或在 `src/data/vehicles.ts`、`src/data/news.ts` 中改路径）：
- `hero-v80.jpg`：首页首屏新途 V80 大图
- `hero-dana-v1.jpg`：首页首屏大拿 V1 大图
- `catalog-v80.jpg` / `catalog-dana-v1.jpg`：车型列表与详情图
- `workshop-ev.svg`：1200 m² 门店/车间展示图（可替换为真实 `.jpg` 实拍图）

## 零服务器免费部署

1. 推送本仓库到 GitHub。
2. **Cloudflare Pages**（免备案秒上线）：导入 GitHub 仓库 → 构建命令 `npm run build` → 输出目录 `dist`。
3. **腾讯云 EdgeOne Pages / 阿里云 ESA Pages**（绑定已备案域名，国内微信/百度极速访问）：同样填 `npm run build` 与 `dist` 即可。
