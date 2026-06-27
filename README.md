# LUMIÈRE Jewelry MVP

一个移动端优先的女性饰品独立站 MVP，使用 Next.js、TypeScript 与 Tailwind CSS 构建。当前以本地 mock data 驱动，保留 Shopify Storefront API 与 Stripe Checkout 的接入边界。

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。

构建与类型检查：

```bash
npm run typecheck
npm run build
npm start
```

## 项目结构

```text
app/
  layout.tsx                 全局布局、导航、购物车与页脚
  page.tsx                   首页
  globals.css                Tailwind 入口、品牌 tokens 与响应式视觉系统
  products/page.tsx          商品列表页
  products/[slug]/page.tsx   商品详情页
components/
  cart-provider.tsx          购物车状态、抽屉、数量修改与提示
  product-browser.tsx        分类筛选和价格/新品排序
  product-card.tsx           统一 4:5 商品卡
  product-gallery.tsx        详情大图与缩略图
  product-information.tsx    材质、尺寸、保养、物流等折叠信息
  trust-strip.tsx            包装、支付、退换与配送信任元素
data/products.ts             本地商品数据
lib/commerce/products.ts     provider-neutral 商品读取层
lib/commerce/checkout.ts     Shopify / Stripe 结账接入边界
lib/shopify/client.ts        Storefront API 请求客户端骨架
public/products/             当前 SVG 占位视觉素材
types/product.ts             商品数据类型
```

## 修改商品数据

编辑 `data/products.ts`。页面通过 `lib/commerce/products.ts` 读取数据，因此后续更换为 Shopify 时无需修改页面组件。

商品图片放在 `public/products/`，并在商品对象的 `images` 数组中填写以 `/products/` 开头的路径。建议所有商品图保持 4:5。

## 接入 Shopify Storefront API

1. 复制 `.env.example` 为 `.env.local`，填写 `SHOPIFY_STORE_DOMAIN`、`SHOPIFY_STOREFRONT_ACCESS_TOKEN` 与 `SHOPIFY_API_VERSION`。
2. 在 `lib/shopify/client.ts` 添加 products / collection / cart GraphQL 查询。
3. 在 `lib/commerce/products.ts` 中把本地数据分支替换为 Shopify 查询并映射到现有 `Product` 类型。
4. 在 `app/api/checkout/route.ts` 创建 Shopify Cart，返回 `checkoutUrl`；购物车 UI 不需要重做。

## 接入 Stripe Checkout

1. 在 `.env.local` 配置 Stripe keys。
2. 新建 `app/api/checkout/route.ts`，根据购物车行项目创建 Checkout Session。
3. 在 `lib/commerce/checkout.ts` 实现请求并返回 Stripe Checkout URL。
4. 将 `components/cart-provider.tsx` 中的预留结账按钮连接到该函数。

价格与库存必须在服务端重新读取和校验，不要信任浏览器传入的金额。

## 部署到 Vercel

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 选择 **Add New → Project** 并导入仓库。
3. Framework Preset 选择 **Next.js**，Root Directory 选择本项目目录（若仓库根目录就是本项目则无需修改）。
4. Build Command 使用 `npm run build`，Output Directory 保持默认。
5. 如果启用 Shopify 或 Stripe，在 Vercel Project Settings → Environment Variables 添加 `.env.example` 对应变量。
6. 点击 Deploy。

当前 mock data 版本不依赖任何环境变量，可直接部署。
