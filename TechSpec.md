# 星梦欢乐谷 - 技术规范文档

## 组件清单

### shadcn/ui 组件
- Button - 主要CTA按钮
- Card - 定价卡片、功能卡片
- Accordion - FAQ手风琴
- Badge - 推荐标签、会员等级徽章
- Tabs - 任务分类切换
- Table - 任务列表、兑换表格
- Progress - 进度指示
- Tooltip - 提示信息

### 自定义组件
- ParticleBackground - Three.js粒子背景
- FloatingCard - 3D浮动卡片
- MagneticButton - 磁性悬停按钮
- ScrollReveal - 滚动揭示包装器
- ParallaxLayer - 视差层
- PricingCard - 3D定价卡片
- TestimonialCarousel - 3D评价轮播
- StepConnector - 步骤连接线动画
- MembershipBadge - 会员等级徽章
- TaskRow - 任务行组件

### 动画组件
- TextReveal - 文字分词揭示
- CountUp - 数字计数动画
- InfiniteMarquee - 无限滚动
- WaveBackground - 波浪背景

## 动画实现表

| 动画效果 | 库 | 实现方式 | 复杂度 |
|---------|-----|---------|--------|
| 粒子背景 | Three.js | Canvas + 着色器 | 高 |
| 3D卡片堆叠 | CSS 3D | transform-style: preserve-3d | 中 |
| 文字分词揭示 | GSAP | SplitText + ScrollTrigger | 中 |
| 滚动视差 | GSAP | ScrollTrigger | 中 |
| 磁性按钮 | CSS | :hover transform | 低 |
| 无限跑马灯 | CSS | @keyframes translateX | 低 |
| 3D定价卡片 | CSS 3D | perspective + rotateY | 中 |
| 评价轮播 | CSS 3D | perspective + rotateY | 中 |
| 步骤连接线 | SVG | stroke-dashoffset动画 | 中 |
| 数字计数 | GSAP | gsap.to() | 低 |
| FAQ手风琴 | CSS | grid-template-rows | 低 |
| 波浪背景 | SVG | path动画 | 中 |

## 项目文件结构

```
app/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn组件
│   │   ├── animations/      # 动画组件
│   │   ├── sections/        # 页面区块
│   │   └── shared/          # 共享组件
│   ├── hooks/               # 自定义hooks
│   ├── lib/                 # 工具函数
│   ├── styles/              # 样式文件
│   ├── types/               # TypeScript类型
│   └── App.tsx
├── public/
│   └── images/              # 图片资源
├── index.html
└── package.json
```

## 依赖列表

### 核心依赖
- react
- react-dom
- typescript
- vite
- tailwindcss

### UI组件
- @radix-ui/* (shadcn依赖)
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react

### 动画库
- gsap
- @gsap/react
- three
- @react-three/fiber

### 工具
- framer-motion (备选)
- react-intersection-observer

## 颜色配置 (Tailwind)

```javascript
// tailwind.config.js
colors: {
  primary: {
    DEFAULT: '#f2a93b',
    dark: '#f2c94c',
    light: '#fef5e7',
  },
  neutral: {
    1: '#ffffff',
    2: '#f6f6f6',
    3: '#dedede',
    4: '#aeaeae',
    5: '#545456',
    6: '#000000',
  }
}
```

## 缓动函数

```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-expo: cubic-bezier(0.7, 0, 0.84, 0);
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-dramatic: cubic-bezier(0.87, 0, 0.13, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
```

## 性能优化策略

1. **图片优化**: 使用WebP格式，懒加载
2. **代码分割**: 路由级别分割
3. **动画优化**: 仅使用transform和opacity
4. **Three.js优化**: 移动端降级，限制粒子数量
5. **字体优化**: 使用font-display: swap
