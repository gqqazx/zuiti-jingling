# AI嘴替网站 - UI设计规范文档

> 文档版本：v1.0
> 基于文档：AI嘴替_PRD设计规范.md、AI嘴替_界面主题规格.md、AI嘴替_开发工单.md
> 创建日期：2026年5月
> 设计风格：童话感但不幼稚，参考Notion/飞书后台的专业现代风格

---

## 一、设计系统基础

### 1.1 栅格系统

#### 断点定义

| 设备类型 | 断点范围 | 列数 | 安全边距 | 最大内容宽度 |
|---------|---------|------|---------|-------------|
| Mobile（手机） | < 768px | 4列 | 16px | 100% - 32px |
| Tablet（平板） | 768px - 1024px | 8列 | 24px | 720px |
| Desktop（桌面） | > 1024px | 12列 | 32px | 1200px |
| Large Desktop（大屏） | > 1440px | 12列 | 48px | 1320px |

#### 栅格间距（Gutter）

| 断点 | Gutter宽度 |
|-----|-----------|
| Mobile | 12px |
| Tablet | 16px |
| Desktop | 24px |
| Large Desktop | 32px |

#### 响应式列宽计算

```
桌面端列宽 = (最大内容宽度 - Gutter × (列数 - 1)) / 列数
桌面端列宽 = (1200 - 24 × 11) / 12 = 93px
```

#### 常用栅格布局

| 布局名称 | 桌面端 | 平板端 | 移动端 |
|---------|-------|-------|-------|
| 全宽 | 12列 | 8列 | 4列 |
| 主内容+侧边栏 | 8列 + 4列 | 5列 + 3列 | 4列（全宽堆叠） |
| 三栏等分 | 各4列 | 各2列（4+4）或堆叠 | 4列（全宽堆叠） |
| 双栏等分 | 各6列 | 各4列 | 4列（全宽堆叠） |
| 单栏居中 | 6列居中 | 6列居中 | 4列 |

---

### 1.2 间距系统

#### 基础间距单位

**基数：4px**

所有间距必须是4px的整数倍。

| 名称 | 数值 | 使用场景 |
|-----|-----|---------|
| `--space-1` | 4px | 紧凑元素间距、图标与文字 |
| `--space-2` | 8px | 小元素间距、按钮组内间距 |
| `--space-3` | 12px | 表单元素间距、标签与输入框 |
| `--space-4` | 16px | 标准内边距、卡片内间距 |
| `--space-5` | 20px | 区块标题与内容间距 |
| `--space-6` | 24px | 卡片间距、页面主要区块间距 |
| `--space-8` | 32px | 大区块间距、页面水平留白 |
| `--space-10` | 40px | 页面顶部/底部留白 |
| `--space-12` | 48px | 大区块分割、英雄区与内容区 |
| `--space-16` | 64px | 页面最大间距、分区留白 |

#### 间距使用规范

```css
/* 组件内部间距 */
--component-padding-sm: var(--space-2);  /* 8px */
--component-padding-md: var(--space-4);  /* 16px */
--component-padding-lg: var(--space-6); /* 24px */

/* 元素与元素间距 */
--element-gap-xs: var(--space-1);  /* 4px */
--element-gap-sm: var(--space-2);   /* 8px */
--element-gap-md: var(--space-3);   /* 12px */
--element-gap-lg: var(--space-4);   /* 16px */

/* 区块间距 */
--section-gap-sm: var(--space-6);  /* 24px */
--section-gap-md: var(--space-8);   /* 32px */
--section-gap-lg: var(--space-12); /* 48px */
```

---

### 1.3 圆角规范

| 圆角名称 | 数值 | 适用元素 |
|---------|-----|---------|
| `--radius-sm` | 4px | 小按钮、标签、徽章、输入框 |
| `--radius-md` | 8px | 标准按钮、表单元素、小卡片 |
| `--radius-lg` | 12px | 主按钮、卡片、弹窗 |
| `--radius-xl` | 16px | 大卡片、模态框、底部抽屉 |
| `--radius-2xl` | 24px | 特殊卡片、欢迎弹窗 |
| `--radius-full` | 9999px | 圆形按钮、头像、胶囊标签 |

#### 组件圆角对应

```css
/* 按钮圆角 */
.btn-sm { border-radius: var(--radius-sm); }    /* 4px */
.btn-md { border-radius: var(--radius-md); }     /* 8px */
.btn-lg { border-radius: var(--radius-lg); }    /* 12px */

/* 卡片圆角 */
.card-sm { border-radius: var(--radius-md); }   /* 8px */
.card-md { border-radius: var(--radius-lg); }    /* 12px */
.card-lg { border-radius: var(--radius-xl); }    /* 16px */

/* 输入框圆角 */
.input { border-radius: var(--radius-md); }      /* 8px */

/* 模态框圆角 */
.modal { border-radius: var(--radius-2xl); }     /* 24px */
```

---

### 1.4 阴影层级

#### 三级阴影定义

| 阴影级别 | CSS值 | 使用场景 |
|---------|-------|---------|
| **Level 1（轻阴影）** | `0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)` | 默认卡片悬停、按钮悬停、小元素 |
| **Level 2（中阴影）** | `0 4px 6px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.03)` | 卡片默认状态、输入框聚焦 |
| **Level 3（深阴影）** | `0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.04)` | 弹窗、模态框、下拉菜单 |

#### 主题色阴影

```css
/* 主题色阴影（用于主要按钮和强调元素） */
--shadow-primary-light: 0 4px 12px rgba(255, 107, 53, 0.2);
--shadow-primary-medium: 0 6px 16px rgba(255, 107, 53, 0.3);
--shadow-primary-heavy: 0 8px 24px rgba(255, 107, 53, 0.4);

/* 风格色阴影 */
--shadow-aggressive: 0 4px 12px rgba(239, 68, 68, 0.3);   /* 硬刚-红 */
--shadow-sarcastic: 0 4px 12px rgba(139, 92, 246, 0.3);   /* 阴阳-紫 */
--shadow-emotional: 0 4px 12px rgba(245, 158, 11, 0.3);  /* 高情商-金 */
--shadow-tactful: 0 4px 12px rgba(236, 72, 153, 0.3);    /* 委婉-粉 */
--shadow-direct: 0 4px 12px rgba(59, 130, 246, 0.3);     /* 直接-蓝 */
```

---

### 1.5 Z-Index层级管理

| 层级名称 | Z-Index值 | 使用场景 | 示例 |
|---------|----------|---------|------|
| **Base（基础层）** | 0 | 默认元素 | 页面背景 |
| **Content（内容层）** | 1-10 | 普通内容 | 文本、图标 |
| **Card（卡片层）** | 10-20 | 卡片、列表项 | 场景卡片、话术卡片 |
| **Dropdown（下拉层）** | 100-200 | 下拉菜单、选择器 | 分类下拉、设置菜单 |
| **Sticky（固定层）** | 300-400 | 固定导航、粘性元素 | 顶部导航（z-index: 300） |
| **Modal Backdrop（遮罩层）** | 500 | 弹窗背景遮罩 | Modal遮罩 |
| **Modal（弹窗层）** | 600-700 | 模态框、对话框 | 确认弹窗、限流弹窗 |
| **Toast（提示层）** | 800-900 | Toast通知 | 复制成功提示 |
| **Tooltip（提示层）** | 950 | Tooltip提示 | 功能说明 |
| **Overlay（特效层）** | 1000-1100 | 全屏覆盖动画 | 变身魔法转场、金色粉末 |
| **Loading（加载层）** | 1200 | 全屏加载 | Loading遮罩 |

#### CSS变量定义

```css
:root {
  --z-base: 0;
  --z-content: 1;
  --z-card: 10;
  --z-dropdown: 100;
  --z-sticky: 300;
  --z-modal-backdrop: 500;
  --z-modal: 600;
  --z-toast: 800;
  --z-tooltip: 950;
  --z-overlay: 1000;
  --z-loading: 1200;
}
```

---

## 二、组件设计规范

### 2.1 Button（按钮）

#### 按钮类型

| 类型 | 名称 | 使用场景 | 样式描述 |
|-----|-----|---------|---------|
| Primary | 主按钮 | 核心操作，如"帮我怼"、"复制回复" | 橙色背景+白色文字 |
| Secondary | 次按钮 | 次要操作，如"换个风格"、"再来一句" | 灰色背景+深色文字 |
| Ghost | 幽灵按钮 | 辅助操作，如"浏览话术库" | 透明背景+边框 |
| Icon | 图标按钮 | 单一功能，如关闭、设置 | 圆形+图标 |

#### 尺寸规格

| 尺寸 | 高度 | 内边距（水平） | 字体大小 | 圆角 | 最小宽度 |
|-----|-----|--------------|---------|-----|---------|
| **Small (sm)** | 32px | 12px | 13px | 4px | 64px |
| **Medium (md)** | 40px | 16px | 14px | 8px | 80px |
| **Large (lg)** | 48px | 24px | 16px | 12px | 120px |
| **Extra Large (xl)** | 56px | 32px | 18px | 12px | 160px |

#### 交互状态

| 状态 | 主按钮样式 | 次按钮样式 | 幽灵按钮样式 |
|-----|----------|----------|-------------|
| **Default** | bg: #B5838D, text: #FFFFFF, shadow | bg: #F1F5F9, text: #3D3544 | bg: transparent, border: #E2E8F0 |
| **Hover** | bg: #D4A8B0, shadow增强 | bg: #E2E8F0 | bg: #FFFAF5, border: #B5838D |
| **Active** | bg: #8E5A66, scale: 0.98 | bg: #CBD5E1, scale: 0.98 | bg: #FFE4D6 |
| **Focus** | ring: 2px #B5838D (偏移2px) | ring: 2px #94A3B8 | ring: 2px #B5838D |
| **Disabled** | bg: #CBD5E1, text: #94A3B8, cursor: not-allowed | bg: #F8F8F8, text: #CBD5E1 | opacity: 0.5 |
| **Loading** | 显示Spinner, 禁用点击 | 显示Spinner | 显示Spinner, 变灰 |

#### 响应式表现

| 设备 | 主按钮宽度 | 次按钮宽度 |
|-----|----------|----------|
| Mobile (<768px) | 100% | 100%，每行一个 |
| Tablet (768-1024px) | auto（适应内容） | auto |
| Desktop (>1024px) | auto | auto |

#### 动画过渡

| 动画属性 | 时长 | 缓动函数 | 变化属性 |
|---------|-----|---------|---------|
| Hover背景色 | 150ms | ease-out | background-color |
| Hover阴影 | 150ms | ease-out | box-shadow, transform |
| Click缩放 | 100ms | ease-out | transform (scale 0.95) |
| Click回弹 | 200ms | cubic-bezier(0.34, 1.56, 0.64, 1) | transform (scale 1.05 → 1) |
| 禁用状态 | 200ms | ease | opacity |
| 加载状态 | 300ms | ease | background-color |

#### 主按钮详细规格（"帮我怼"按钮）

```css
.btn-generate {
  /* 尺寸 */
  height: 48px;
  padding: 0 32px;
  min-width: 160px;
  border-radius: 12px;
  
  /* 字体 */
  font-size: 16px;
  font-weight: 600;
  font-family: inherit;
  
  /* 颜色 */
  background-color: #B5838D;
  color: #FFFFFF;
  
  /* 阴影 */
  box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
  
  /* 过渡 */
  transition: all 0.15s ease-out;
  
  /* 禁用样式 */
  &:disabled {
    background-color: #94A3B8;
    box-shadow: none;
    cursor: not-allowed;
  }
  
  /* 悬停样式 */
  &:hover:not(:disabled) {
    background-color: #D4A8B0;
    box-shadow: 0 6px 16px rgba(255, 107, 53, 0.4);
    transform: translateY(-1px);
  }
  
  /* 点击样式 */
  &:active:not(:disabled) {
    background-color: #8E5A66;
    transform: scale(0.98);
  }
}
```

#### 复制按钮详细规格

```css
.btn-copy {
  /* 尺寸 */
  height: 56px;
  padding: 0 32px;
  width: 100%;
  border-radius: 12px;
  
  /* 字体 */
  font-size: 18px;
  font-weight: 600;
  
  /* 颜色 */
  background-color: #B5838D;
  color: #FFFFFF;
  
  /* 阴影 */
  box-shadow: 0 6px 16px rgba(255, 107, 53, 0.4);
  
  /* 点击反馈 */
  &:active {
    animation: copyClick 0.3s ease;
  }
  
  /* 复制成功状态 */
  &.copied {
    background-color: #6BCB77;
    animation: celebrate 0.5s ease;
  }
}

@keyframes copyClick {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}
```

---

### 2.2 Input（输入框）

#### 输入框类型

| 类型 | 名称 | 使用场景 | 特征 |
|-----|-----|---------|------|
| Text | 文本输入 | 普通文字输入 | 标准单行输入 |
| Textarea | 文本域 | 多行文本，如用户输入区 | 自动高度增长 |
| Search | 搜索框 | 搜索功能 | 左侧搜索图标、右侧清除按钮 |
| Number | 数字输入 | 数字输入 | 带增减按钮 |

#### 尺寸规格

| 尺寸 | 高度 | 内边距 | 字体大小 | 圆角 |
|-----|-----|-------|---------|-----|
| **Small (sm)** | 32px | 8px 12px | 13px | 4px |
| **Medium (md)** | 40px | 10px 16px | 14px | 8px |
| **Large (lg)** | 48px | 12px 16px | 16px | 8px |
| **Extra Large (xl)** | 120px (最小) | 16px | 16px | 16px |

#### 交互状态

| 状态 | 边框颜色 | 背景色 | 阴影 | 其他 |
|-----|---------|-------|-----|------|
| **Default** | #E2E8F0 | #FFFFFF | 无 | - |
| **Hover** | #CBD5E1 | #FFFFFF | Level 1 | - |
| **Focus** | #B5838D | #FFFFFF | Level 2 | 萤火虫光点效果 |
| **Filled** | #E2E8F0 | #FFFFFF | 无 | - |
| **Error** | #EF4444 | #FEF2F2 | 无 | 显示错误提示 |
| **Disabled** | #F1F5F9 | #F8F8F8 | 无 | 文字变灰 |

#### 组件结构

```html
<!-- 带图标的输入框 -->
<div class="input-wrapper">
  <div class="input-icon left">
    <svg>...</svg>  <!-- 左侧图标 -->
  </div>
  <input class="input-field" type="text" placeholder="..." />
  <div class="input-icon right">
    <!-- 可选的右侧图标/清除按钮 -->
  </div>
</div>

<!-- 带错误提示的输入框 -->
<div class="input-wrapper error">
  <input class="input-field" />
  <span class="input-error">错误提示文字</span>
</div>
```

#### CSS规格

```css
.input-field {
  /* 尺寸 */
  height: 40px;
  padding: 0 16px;
  
  /* 字体 */
  font-size: 14px;
  font-family: inherit;
  color: #3D3544;
  
  /* 边框 */
  border: 2px solid #E2E8F0;
  border-radius: 8px;
  
  /* 背景 */
  background-color: #FFFFFF;
  
  /* 过渡 */
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  
  /* Focus状态 */
  &:focus {
    outline: none;
    border-color: #B5838D;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05), 
                0 2px 4px rgba(0, 0, 0, 0.03);
  }
  
  /* Error状态 */
  &.error {
    border-color: #EF4444;
    background-color: #FEF2F2;
    
    &:focus {
      border-color: #EF4444;
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
  }
  
  /* Disabled状态 */
  &:disabled {
    background-color: #F8F8F8;
    color: #94A3B8;
    cursor: not-allowed;
  }
  
  /* Placeholder */
  &::placeholder {
    color: #94A3B8;
  }
}

/* 文本域特殊样式 */
.input-textarea {
  height: auto;
  min-height: 120px;
  padding: 16px;
  border-radius: 16px;
  resize: none;
  line-height: 1.6;
  
  /* 自动增长 */
  &:is([rows]) {
    height: auto;
  }
}

/* 搜索框样式 */
.input-search {
  padding-left: 40px;
  background-image: url('/icons/search.svg');
  background-repeat: no-repeat;
  background-position: 12px center;
}
```

#### 萤火虫光点效果

```css
/* 聚焦时的萤火虫效果 */
.input-wrapper:focus-within .firefly-container {
  opacity: 1;
}

.firefly {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  filter: blur(1px);
  animation: fireflyFloat 3s ease-in-out infinite;
}

@keyframes fireflyFloat {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.6;
  }
  25% {
    transform: translate(10px, -15px) scale(1.2);
    opacity: 1;
  }
  50% {
    transform: translate(-5px, -25px) scale(0.8);
    opacity: 0.4;
  }
  75% {
    transform: translate(15px, -10px) scale(1.1);
    opacity: 0.8;
  }
}
```

#### 字数统计

```css
.word-count {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 12px;
  color: #94A3B8;
  
  &.warning {
    color: #F59E0B;
  }
  
  &.error {
    color: #EF4444;
  }
}
```

#### 响应式表现

| 设备 | 输入框宽度 | 字数统计位置 |
|-----|----------|------------|
| Mobile | 100% | 跟随输入框右对齐 |
| Tablet | 100% | 跟随输入框右对齐 |
| Desktop | 最大640px，居中 | 跟随输入框右对齐 |

---

### 2.3 Card（卡片）

#### 卡片类型

| 类型 | 名称 | 使用场景 | 尺寸规格 |
|-----|-----|---------|---------|
| DialogBubble | 对话卡片 | 首页用户输入/回复展示 | 宽度auto，最大300px |
| Scene | 场景卡片 | 场景选择页 | 宽度100%，高度140px |
| Template | 模板卡片 | 话术库列表 | 宽度100%，高度auto |
| LibraryItem | 话术项卡片 | 话术库单项 | 宽度100%，高度auto |

#### 卡片结构

```html
<div class="card [card-type]">
  <div class="card-header">
    <!-- 可选的头部区域 -->
  </div>
  <div class="card-body">
    <!-- 主要内容区域 -->
  </div>
  <div class="card-footer">
    <!-- 可选的底部区域 -->
  </div>
</div>
```

#### 对话卡片详细规格

```css
.card-dialog {
  /* 最大宽度 */
  max-width: 300px;
  
  /* 圆角 */
  border-radius: 16px;
  
  /* 内边距 */
  padding: 16px 20px;
  
  /* 阴影 */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  
  /* 过渡 */
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  /* 悬停效果 */
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
  
  /* 用户气泡 - 右侧 */
  &.user {
    background-color: #B5838D;
    color: #FFFFFF;
    border-radius: 16px 16px 4px 16px;
    margin-left: auto;
  }
  
  /* 嘟嘟气泡 - 左侧 */
  &.assistant {
    background-color: #FFFFFF;
    color: #3D3544;
    border-radius: 16px 16px 16px 4px;
    border: 2px solid #E2E8F0;
    
    /* 根据风格变色 */
    &.style-aggressive { border-color: #EF4444; }
    &.style-sarcastic { border-color: #8B5CF6; }
    &.style-emotional { border-color: #F59E0B; }
    &.style-tactful { border-color: #EC4899; }
    &.style-direct { border-color: #3B82F6; }
  }
}

/* 小三角指向 */
.card-dialog.user::after {
  content: '';
  position: absolute;
  right: -8px;
  bottom: 12px;
  border: 8px solid transparent;
  border-left-color: #B5838D;
}

.card-dialog.assistant::after {
  content: '';
  position: absolute;
  left: -8px;
  bottom: 12px;
  border: 8px solid transparent;
  border-right-color: #FFFFFF;
}
```

#### 场景卡片详细规格

```css
.card-scene {
  /* 尺寸 */
  width: 100%;
  height: 140px;
  
  /* 布局 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  
  /* 样式 */
  background-color: #FFFFFF;
  border: 2px solid #E2E8F0;
  border-radius: 12px;
  padding: 16px;
  
  /* 过渡 */
  transition: all 0.2s ease;
  
  /* 悬停效果 */
  &:hover {
    border-color: #B5838D;
    background-color: #FFFAF5;
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(255, 107, 53, 0.15);
  }
  
  /* 激活状态 */
  &.active {
    border-color: #B5838D;
    background-color: #B5838D;
    color: #FFFFFF;
    
    .scene-icon,
    .scene-title {
      color: #FFFFFF;
    }
  }
}

/* 场景图标 */
.scene-icon {
  font-size: 32px;
  transition: transform 0.2s ease;
}

.card-scene:hover .scene-icon {
  transform: scale(1.1);
}

/* 场景标题 */
.scene-title {
  font-size: 14px;
  font-weight: 500;
  color: #3D3544;
  text-align: center;
}
```

#### 模板卡片详细规格

```css
.card-template {
  /* 尺寸 */
  width: 100%;
  
  /* 布局 */
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  /* 样式 */
  background-color: #FFFFFF;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #E2E8F0;
  
  /* 过渡 */
  transition: all 0.2s ease;
  
  /* 悬停效果 */
  &:hover {
    border-color: #B5838D;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
  
  /* 头部 - 标签区 */
  .template-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  /* 内容区 */
  .template-content {
    font-size: 14px;
    line-height: 1.6;
    color: #3D3544;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* 底部 - 操作区 */
  .template-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 8px;
  }
}

/* 风格标签 */
.style-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  
  &.aggressive { background: rgba(239, 68, 68, 0.1); color: #EF4444; }
  &.sarcastic { background: rgba(139, 92, 246, 0.1); color: #8B5CF6; }
  &.emotional { background: rgba(245, 158, 11, 0.1); color: #F59E0B; }
  &.tactful { background: rgba(236, 72, 153, 0.1); color: #EC4899; }
  &.direct { background: rgba(59, 130, 246, 0.1); color: #3B82F6; }
}
```

#### 响应式表现

| 设备 | 场景卡片布局 | 模板卡片布局 |
|-----|------------|------------|
| Mobile | 单列，全宽 | 单列，全宽 |
| Tablet | 2列网格 | 单列，全宽 |
| Desktop | 3-4列网格 | 单列，最大640px |

---

### 2.4 Tag/Chip（标签）

#### 标签类型

| 类型 | 名称 | 使用场景 | 样式特征 |
|-----|-----|---------|---------|
| Category | 分类标签 | 场景分类筛选 | 带图标或文字 |
| Status | 状态标签 | 显示回复风格 | 带风格颜色 |
| Closable | 可关闭标签 | 筛选条件 | 带关闭按钮 |

#### 尺寸规格

| 尺寸 | 高度 | 内边距 | 字体大小 | 圆角 |
|-----|-----|-------|---------|-----|
| Small | 24px | 4px 8px | 12px | 4px |
| Medium | 28px | 6px 12px | 13px | 6px |
| Large | 32px | 8px 16px | 14px | 8px |

#### 交互状态

| 状态 | 样式描述 |
|-----|---------|
| **Default** | 浅色背景，深色文字 |
| **Hover** | 背景加深，cursor: pointer |
| **Active/Selected** | 主题色背景，白色文字 |
| **Disabled** | 灰色背景，浅色文字，cursor: not-allowed |

#### CSS规格

```css
.tag {
  /* 尺寸 */
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  
  /* 字体 */
  font-size: 13px;
  font-weight: 500;
  
  /* 圆角 */
  border-radius: 6px;
  
  /* 过渡 */
  transition: all 0.15s ease;
  
  /* Default状态 */
  background-color: #F1F5F9;
  color: #64748B;
  
  /* Hover状态 */
  &:hover {
    background-color: #E2E8F0;
    cursor: pointer;
  }
  
  /* Active状态 */
  &.active {
    background-color: #B5838D;
    color: #FFFFFF;
    
    &:hover {
      background-color: #D4A8B0;
    }
  }
  
  /* Disabled状态 */
  &.disabled {
    background-color: #F8F8F8;
    color: #CBD5E1;
    cursor: not-allowed;
  }
}

/* 可关闭标签 */
.tag-closable {
  .tag-close {
    margin-left: 6px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.15s ease;
    
    &:hover {
      background-color: rgba(0, 0, 0, 0.1);
    }
  }
}

/* 风格标签变体 */
.tag.aggressive { background-color: rgba(239, 68, 68, 0.1); color: #EF4444; }
.tag.sarcastic { background-color: rgba(139, 92, 246, 0.1); color: #8B5CF6; }
.tag.emotional { background-color: rgba(245, 158, 11, 0.1); color: #F59E0B; }
.tag.tactful { background-color: rgba(236, 72, 153, 0.1); color: #EC4899; }
.tag.direct { background-color: rgba(59, 130, 246, 0.1); color: #3B82F6; }

/* 选中时的风格标签 */
.tag.active.aggressive { background-color: #EF4444; color: #FFFFFF; }
.tag.active.sarcastic { background-color: #8B5CF6; color: #FFFFFF; }
.tag.active.emotional { background-color: #F59E0B; color: #FFFFFF; }
.tag.active.tactful { background-color: #EC4899; color: #FFFFFF; }
.tag.active.direct { background-color: #3B82F6; color: #FFFFFF; }
```

---

### 2.5 Modal/Dialog（弹窗）

#### 弹窗类型

| 类型 | 名称 | 使用场景 | 尺寸规格 |
|-----|-----|---------|---------|
| Confirm | 确认弹窗 | 删除确认、清空历史 | 宽度320px |
| Content | 内容弹窗 | 功能介绍、升级说明 | 宽度400px |
| BottomSheet | 底部抽屉 | 移动端操作列表 | 底部弹出，高度auto |

#### 弹窗结构

```html
<div class="modal-overlay" data-state="open|closed">
  <div class="modal" role="dialog" aria-modal="true">
    <div class="modal-header">
      <h3 class="modal-title">标题</h3>
      <button class="modal-close" aria-label="关闭">
        <svg>...</svg>
      </button>
    </div>
    <div class="modal-body">
      <!-- 内容区域 -->
    </div>
    <div class="modal-footer">
      <!-- 操作按钮 -->
    </div>
  </div>
</div>
```

#### 尺寸规格

| 弹窗类型 | 宽度 | 最小高度 | 内边距 | 圆角 |
|---------|-----|---------|-------|-----|
| Confirm | 320px | 160px | 24px | 24px |
| Content | 400px | 240px | 32px | 24px |
| BottomSheet | 100%（移动端），480px（桌面端） | auto | 24px | 24px 24px 0 0 |

#### 遮罩层规格

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: var(--z-modal-backdrop);
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* 过渡动画 */
  transition: opacity 0.2s ease, visibility 0.2s ease;
  
  &[data-state="closed"] {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
}
```

#### 弹窗主体规格

```css
.modal {
  position: relative;
  width: 400px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  
  background-color: #FFFFFF;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  
  overflow: hidden;
  display: flex;
  flex-direction: column;
  
  /* 入场动画 */
  animation: modalEnter 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* 退出动画 */
  &[data-state="closed"] {
    animation: modalExit 0.2s ease forwards;
  }
}

@keyframes modalEnter {
  0% {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes modalExit {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.95);
  }
}

/* 弹窗头部 */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #E2E8F0;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #3D3544;
  margin: 0;
}

/* 关闭按钮 */
.modal-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
  
  &:hover {
    background-color: #F1F5F9;
  }
}

/* 弹窗内容区 */
.modal-body {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

/* 弹窗底部 */
.modal-footer {
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #E2E8F0;
  justify-content: flex-end;
}
```

#### 底部抽屉规格（移动端）

```css
.bottom-sheet {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  
  background-color: #FFFFFF;
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
  
  max-height: 80vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  
  /* 入场动画 */
  animation: sheetEnter 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* 拖动条 */
  .sheet-handle {
    width: 40px;
    height: 4px;
    background-color: #E2E8F0;
    border-radius: 2px;
    margin: 12px auto;
  }
}

@keyframes sheetEnter {
  0% {
    transform: translateY(100%);
  }
  100% {
    transform: translateY(0);
  }
}

/* 桌面端隐藏底部抽屉，显示普通弹窗 */
@media (min-width: 768px) {
  .bottom-sheet {
    position: fixed;
    top: 50%;
    left: 50%;
    bottom: auto;
    transform: translate(-50%, -50%);
    border-radius: 24px;
    max-width: 480px;
    animation: modalEnter 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}
```

#### 限流弹窗详细规格

```css
.limit-modal {
  text-align: center;
  
  /* 表情图标 */
  .limit-emoji {
    font-size: 64px;
    margin-bottom: 20px;
  }
  
  /* 标题 */
  .limit-title {
    font-size: 20px;
    font-weight: 600;
    color: #3D3544;
    margin-bottom: 8px;
  }
  
  /* 副标题 */
  .limit-subtitle {
    font-size: 14px;
    color: #64748B;
    margin-bottom: 20px;
  }
  
  /* 引导文案 */
  .limit-hint {
    font-size: 14px;
    color: #64748B;
    line-height: 1.6;
    margin-bottom: 24px;
  }
  
  /* 按钮组 */
  .limit-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    
    .btn-primary {
      height: 48px;
      font-size: 16px;
    }
    
    .btn-secondary {
      height: 40px;
      font-size: 14px;
    }
  }
}
```

---

### 2.6 Toast/Snackbar（提示）

#### Toast类型

| 类型 | 名称 | 使用场景 | 图标 |
|-----|-----|---------|-----|
| Success | 成功提示 | 复制成功、操作成功 | 绿色勾选 |
| Error | 错误提示 | 操作失败、复制失败 | 红色叉 |
| Info | 信息提示 | 一般提示信息 | 蓝色i |
| Warning | 警告提示 | 额度提醒、超长输入警告 | 橙色感叹号 |

#### Toast规格

```css
.toast {
  /* 尺寸 */
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 280px;
  max-width: 400px;
  padding: 14px 16px;
  
  /* 样式 */
  background-color: #3D3544;
  color: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  
  /* 字体 */
  font-size: 14px;
  line-height: 1.4;
  
  /* 入场动画 */
  animation: toastEnter 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes toastEnter {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Toast图标 */
.toast-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* Toast内容 */
.toast-content {
  flex: 1;
}

/* Toast关闭按钮 */
.toast-close {
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.15s ease;
  
  &:hover {
    opacity: 1;
  }
}

/* Toast类型变体 */
.toast.success {
  background-color: #059669;
}

.toast.error {
  background-color: #DC2626;
}

.toast.info {
  background-color: #2563EB;
}

.toast.warning {
  background-color: #D97706;
}
```

#### 鼓励语Toast（复制成功）

```css
.encourage-toast {
  /* 鼓励语特殊样式 */
  background: linear-gradient(135deg, #B5838D, #FF8F65);
  font-weight: 500;
  
  /* 嘟妈的图标 */
  .toast-dudu {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
  }
}
```

#### Toast位置与堆叠

```css
.toast-container {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-toast);
  
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  
  /* 移动端 */
  @media (max-width: 768px) {
    bottom: 16px;
    left: 16px;
    right: 16px;
    transform: none;
    
    .toast {
      width: 100%;
      max-width: none;
    }
  }
}

/* 堆叠显示 */
.toast-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  .toast {
    animation: toastSlideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  
  .toast:nth-child(2) {
    animation-delay: 0.05s;
  }
  
  .toast:nth-child(3) {
    animation-delay: 0.1s;
  }
}
```

#### 自动消失时间

| Toast类型 | 显示时长 | 是否可手动关闭 |
|----------|---------|--------------|
| Success | 3秒 | 是 |
| Error | 5秒 | 是 |
| Info | 4秒 | 是 |
| Warning | 4秒 | 是 |
| Encourage | 4秒 | 是 |

---

### 2.7 Navigation（导航）

#### 导航类型

| 类型 | 名称 | 使用场景 | 高度 |
|-----|-----|---------|-----|
| Header | 顶部导航 | 所有页面顶部固定 | 64px |
| BottomTab | 底部标签栏 | 移动端主导航 | 56px（不含安全区） |
| Sidebar | 侧边栏 | 话术库侧边栏 | 100vh |

#### 顶部导航规格

```css
.header {
  /* 尺寸 */
  position: sticky;
  top: 0;
  height: 64px;
  padding: 0 32px;
  
  /* 布局 */
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  /* 背景 */
  background-color: #FFFFFF;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  backdrop-filter: blur(8px);
  
  z-index: var(--z-sticky);
}

/* Logo区域 */
.header-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  
  .logo-text {
    font-size: 24px;
    font-weight: 700;
    color: #B5838D;
    transition: transform 0.2s ease;
    
    &:hover {
      transform: scale(1.02);
    }
  }
  
  .logo-slogan {
    font-size: 13px;
    color: #94A3B8;
    
    @media (max-width: 768px) {
      display: none;
    }
  }
}

/* 主题切换按钮组 */
.theme-switcher {
  display: flex;
  gap: 8px;
}

.theme-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.05);
    background: #FFFAF5;
  }
  
  &.active {
    background: linear-gradient(135deg, #B5838D, #FF8F65);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    
    svg {
      color: #FFFFFF;
    }
  }
}

/* 移动端导航 */
@media (max-width: 768px) {
  .header {
    height: 56px;
    padding: 0 16px;
  }
  
  .header-logo .logo-text {
    font-size: 20px;
  }
}
```

#### 底部标签栏规格（移动端）

```css
.bottom-tab {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 56px;
  padding-bottom: env(safe-area-inset-bottom);
  
  background-color: #FFFFFF;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  
  display: flex;
  justify-content: space-around;
  align-items: center;
  
  z-index: var(--z-sticky);
}

/* 标签项 */
.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  
  .tab-icon {
    width: 24px;
    height: 24px;
    color: #94A3B8;
    transition: color 0.15s ease;
  }
  
  .tab-label {
    font-size: 11px;
    color: #94A3B8;
    transition: color 0.15s ease;
  }
  
  /* 激活状态 */
  &.active {
    .tab-icon,
    .tab-label {
      color: #B5838D;
    }
  }
  
  /* Hover状态 */
  &:hover:not(.active) {
    .tab-icon,
    .tab-label {
      color: #64748B;
    }
  }
}
```

#### 侧边栏规格（话术库）

```css
.sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100vh;
  
  background-color: #FFFFFF;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  
  display: flex;
  flex-direction: column;
  
  z-index: var(--z-modal);
  
  /* 入场动画 */
  animation: sidebarEnter 0.3s ease;
  
  @media (max-width: 768px) {
    width: 100%;
  }
}

@keyframes sidebarEnter {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(0);
  }
}

/* 侧边栏头部 */
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid #E2E8F0;
}

.sidebar-title {
  font-size: 18px;
  font-weight: 600;
  color: #3D3544;
}

/* 侧边栏内容 */
.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

/* 侧边栏底部 */
.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid #E2E8F0;
}
```

---

### 2.8 Dropdown/Select（下拉选择）

#### 下拉菜单规格

```css
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-trigger {
  /* 与按钮样式一致 */
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  
  background-color: #FFFFFF;
  border: 2px solid #E2E8F0;
  border-radius: 8px;
  
  font-size: 14px;
  color: #3D3544;
  cursor: pointer;
  
  transition: border-color 0.15s ease;
  
  &:hover {
    border-color: #CBD5E1;
  }
  
  &.open {
    border-color: #B5838D;
  }
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 200px;
  
  background-color: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  
  padding: 8px;
  z-index: var(--z-dropdown);
  
  /* 入场动画 */
  animation: dropdownEnter 0.2s ease;
}

@keyframes dropdownEnter {
  0% {
    opacity: 0;
    transform: translateY(-8px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  
  border-radius: 8px;
  font-size: 14px;
  color: #3D3544;
  cursor: pointer;
  
  transition: background-color 0.15s ease;
  
  &:hover {
    background-color: #F1F5F9;
  }
  
  &.selected {
    background-color: #FFFAF5;
    color: #B5838D;
    font-weight: 500;
  }
  
  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
```

---

### 2.9 Toggle/Switch（开关）

#### 开关规格

```css
.toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  
  /* 关闭状态 */
  .toggle-track {
    width: 44px;
    height: 24px;
    background-color: #E2E8F0;
    border-radius: 12px;
    
    transition: background-color 0.2s ease;
  }
  
  /* 圆形滑块 */
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    background-color: #FFFFFF;
    border-radius: 50%;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    
    transition: transform 0.2s ease;
  }
  
  /* 开启状态 */
  &.on .toggle-track {
    background-color: #B5838D;
  }
  
  &.on .toggle-thumb {
    transform: translateX(20px);
  }
  
  /* 禁用状态 */
  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    
    .toggle-track {
      background-color: #CBD5E1;
    }
  }
  
  /* 悬停状态 */
  &:hover:not(.disabled) .toggle-thumb {
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  }
}

/* 开关标签 */
.toggle-label {
  margin-left: 12px;
  font-size: 14px;
  color: #3D3544;
}
```

---

### 2.10 Avatar（头像）

#### 头像类型

| 类型 | 名称 | 尺寸 | 使用场景 |
|-----|-----|-----|---------|
| Dudu | 嘟嘟头像 | 80px（桌面）/ 64px（移动） | 嘟嘟动画人物 |
| User | 用户头像 | 40px | 侧边栏用户信息 |

#### 头像规格

```css
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  
  border-radius: 50%;
  overflow: hidden;
  
  /* 嘟嘟头像 */
  &.avatar-dudu {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #FFE4D6, #FFFAF5);
    border: 3px solid #B5838D;
    
    @media (max-width: 768px) {
      width: 64px;
      height: 64px;
    }
    
    /* 动画人物容器 */
    .dudu-container {
      width: 100%;
      height: 100%;
    }
  }
  
  /* 用户头像 */
  &.avatar-user {
    width: 40px;
    height: 40px;
    background-color: #F1F5F9;
    
    .user-initial {
      font-size: 16px;
      font-weight: 600;
      color: #64748B;
    }
  }
  
  /* 尺寸变体 */
  &.size-sm { width: 32px; height: 32px; }
  &.size-md { width: 40px; height: 40px; }
  &.size-lg { width: 56px; height: 56px; }
  &.size-xl { width: 80px; height: 80px; }
  
  /* 状态 */
  &.online::after {
    content: '';
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 12px;
    height: 12px;
    background-color: #6BCB77;
    border: 2px solid #FFFFFF;
    border-radius: 50%;
  }
}
```

---

### 2.11 Skeleton Loading（骨架屏）

#### 骨架屏类型

| 类型 | 名称 | 使用场景 |
|-----|-----|---------|
| Card | 卡片骨架 | 场景卡片、模板卡片加载中 |
| List | 列表骨架 | 话术库列表、历史记录加载中 |
| Dialog | 对话骨架 | 对话气泡加载中 |

#### 骨架屏规格

```css
.skeleton {
  background: linear-gradient(
    90deg,
    #F1F5F9 0%,
    #E2E8F0 50%,
    #F1F5F9 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  
  border-radius: 8px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* 卡片骨架 */
.skeleton-card {
  padding: 16px;
  background-color: #FFFFFF;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  
  .skeleton-image {
    width: 100%;
    height: 80px;
    margin-bottom: 12px;
    border-radius: 8px;
  }
  
  .skeleton-title {
    height: 20px;
    width: 60%;
    margin-bottom: 8px;
  }
  
  .skeleton-text {
    height: 14px;
    width: 100%;
    margin-bottom: 6px;
    
    &:last-child {
      width: 80%;
    }
  }
}

/* 列表骨架 */
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  .skeleton-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    
    .skeleton-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    
    .skeleton-content {
      flex: 1;
      
      .skeleton-line {
        height: 14px;
        margin-bottom: 6px;
        
        &:last-child {
          width: 60%;
        }
      }
    }
  }
}

/* 对话骨架 */
.skeleton-dialog {
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  .skeleton-bubble {
    height: 60px;
    border-radius: 16px;
    max-width: 280px;
    
    &.user {
      align-self: flex-end;
      background-color: #FFE4D6;
    }
    
    &.assistant {
      align-self: flex-start;
      background-color: #F1F5F9;
    }
  }
}
```

---

### 2.12 Tooltip（提示）

#### Tooltip规格

```css
.tooltip {
  position: relative;
  display: inline-flex;
}

.tooltip-content {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  
  padding: 8px 12px;
  
  background-color: #3D3544;
  color: #FFFFFF;
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
  
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  
  z-index: var(--z-tooltip);
  
  opacity: 0;
  visibility: hidden;
  
  transition: opacity 0.15s ease, visibility 0.15s ease;
  
  /* 小三角 */
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: #3D3544;
  }
}

/* 悬停显示 */
.tooltip:hover .tooltip-content,
.tooltip:focus .tooltip-content {
  opacity: 1;
  visibility: visible;
}

/* 位置变体 */
.tooltip-content.top { bottom: calc(100% + 8px); }
.tooltip-content.bottom { top: calc(100% + 8px); bottom: auto;
  &::after {
    top: auto;
    bottom: 100%;
    border-top-color: transparent;
    border-bottom-color: #3D3544;
  }
}
.tooltip-content.left { left: auto; right: calc(100% + 8px); transform: none; }
.tooltip-content.right { left: calc(100% + 8px); transform: none; }
```

---

### 2.13 Badge/徽标

#### 徽章规格

```css
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  
  font-size: 11px;
  font-weight: 600;
  color: #FFFFFF;
  
  background-color: #B5838D;
  border-radius: 9px;
  
  /* 位置 */
  &.badge-top-right {
    position: absolute;
    top: -4px;
    right: -4px;
  }
}

/* 数字显示 */
.badge-number {
  font-variant-numeric: tabular-nums;
}

/* 点状徽章 */
.badge-dot {
  width: 8px;
  height: 8px;
  min-width: 8px;
  padding: 0;
  border-radius: 50%;
}

/* Pro徽章 */
.badge-pro {
  background: linear-gradient(135deg, #F59E0B, #FBBF24);
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
}
```

---

## 三、页面线框布局

### 3.1 首页（核心页面）

#### 桌面端布局（>1024px）

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER (64px, sticky)                                              │
│ ┌─────────────────────────────────────────┬───────────────────────┐  │
│ │ Logo "AI嘴替"  +  Slogan               │ [💬][📝][✉️] 主题切换  │  │
│ └─────────────────────────────────────────┴───────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  HERO区域 (min-height: 100vh)                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │                                                               │   │
│  │  ┌─────────────────────────┐    ┌─────────────────────────┐  │   │
│  │  │                         │    │                         │  │   │
│  │  │  主标题区 (6列)          │    │  嘟嘟动画区 (4列)       │  │   │
│  │  │                         │    │                         │  │   │
│  │  │  "帮你说不出的话        │    │      ┌───────┐          │  │   │
│  │  │   帮你怼不敢怼的人"     │    │      │ 嘟嘟  │          │  │   │
│  │  │                         │    │      │ 动画  │          │  │   │
│  │  │  ┌───────────────────┐  │    │      └───────┘          │  │   │
│  │  │  │                   │  │    │                         │  │   │
│  │  │  │  风格选择 (5个)   │  │    │                         │  │   │
│  │  │  │  [😤][😏][🧠][🌸][👆]│  │    │                         │  │   │
│  │  │  └───────────────────┘  │    │                         │  │   │
│  │  │                         │    │                         │  │   │
│  │  │  ┌───────────────────┐  │    │                         │  │   │
│  │  │  │ 粘贴对方说的话... │  │    │                         │  │   │
│  │  │  │                   │  │    │                         │  │   │
│  │  │  │      0/500       │  │    │                         │  │   │
│  │  │  └───────────────────┘  │    │                         │  │   │
│  │  │                         │    │                         │  │   │
│  │  │  ┌───────────────────┐  │    │                         │  │   │
│  │  │  │    帮我怼         │  │    │                         │  │   │
│  │  │  └───────────────────┘  │    │                         │  │   │
│  │  │                         │    │                         │  │   │
│  │  │  剩余次数: 3/3          │    │                         │  │   │
│  │  └─────────────────────────┘    └─────────────────────────┘  │   │
│  │                                                               │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  结果展示区 (生成后显示)                                             │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │                                                               │   │
│  │  ┌───────────────┐        ┌─────────────────────────────┐     │   │
│  │  │ 嘟嘟动画 (左) │        │ 回复气泡 (右)               │     │   │
│  │  │               │        │ ┌─────────────────────────┐ │     │   │
│  │  │   [嘟嘟]      │        │ │ 回复内容...             │ │     │   │
│  │  │               │        │ └─────────────────────────┘ │     │   │
│  │  │               │        │ ┌─────────────────────────┐ │     │   │
│  │  │               │        │ │    复制回复              │ │     │   │
│  │  │               │        │ └─────────────────────────┘ │     │   │
│  │  │               │        │ [换个风格][再来一句][话术库] │     │   │
│  │  └───────────────┘        └─────────────────────────────┘     │   │
│  │                                                               │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                              │
│ 版权信息 | 免责声明                                                  │
└─────────────────────────────────────────────────────────────────────┘
```

#### 移动端布局 (<768px)

```
┌─────────────────────────┐
│ HEADER (56px)           │
│ Logo        [💬][📝][✉️] │
├─────────────────────────┤
│                         │
│  HERO区域 (flex: 1)     │
│                         │
│  ┌───────────────────┐  │
│  │ 主标题            │  │
│  │ "帮你说不出的话    │  │
│  │  帮你怼不敢怼的人" │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  [😤][😏][🧠][🌸][👆]│  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │ 粘贴对方说的话... │  │
│  │                   │  │
│  │           0/500   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │    帮我怼         │  │
│  └───────────────────┘  │
│                         │
│  剩余次数: 3/3          │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │    [嘟嘟动画]     │  │
│  │      较小尺寸     │  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
├─────────────────────────┤
│ BOTTOM TAB (56px)       │
│ [首页] [话术库] [历史] [设置] │
└─────────────────────────┘
```

#### 关键组件位置和尺寸

| 组件 | 桌面端位置 | 桌面端尺寸 | 移动端位置 | 移动端尺寸 |
|-----|----------|----------|----------|----------|
| Logo | 左上 | 字号24px | 左上 | 字号20px |
| 主题切换 | 右上 | 40×40px×3 | 右上 | 32×32px×3 |
| 主标题 | 左侧6列 | 最大480px | 全宽居中 | 100% |
| 嘟嘟动画 | 右侧4列 | 300×400px | 底部居中 | 160×200px |
| 风格按钮组 | 主标题下方 | 48×48px×5 | 全宽 | 44×44px×5 |
| 输入框 | 主标题下方 | 100%, min-height: 120px | 全宽 | min-height: 100px |
| 字数统计 | 输入框右下角 | 内联 | 输入框右下角 | 内联 |
| 生成按钮 | 输入框下方 | 100%, 48px高 | 全宽 | 48px高 |
| 剩余次数 | 按钮下方 | 内联文字 | 按钮下方 | 内联文字 |
| 回复气泡 | 嘟嘟动画右侧 | max-width: 400px | 全宽 | max-width: 100% |
| 底部Tab | 无 | - | 固定底部 | 56px高 |

---

### 3.2 对话生成页（生成流程）

#### 桌面端布局

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER (64px)                                                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  进度指示器                                                     │    │
│  │  ○ 输入 ─── ○ 生成 ─── ○ 完成                                 │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌─────────────────────────────────┐  ┌───────────────────────────┐  │
│  │                                 │  │                           │  │
│  │  输入区 (40%)                    │  │  嘟嘟动画区 (60%)          │  │
│  │                                 │  │                           │  │
│  │  ┌─────────────────────────┐   │  │      ┌─────────┐         │  │
│  │  │                         │   │  │      │         │         │  │
│  │  │  [😤][😏][🧠][🌸][👆]   │   │  │      │ 嘟嘟    │         │  │
│  │  │                         │   │  │      │ 愤怒蓄力 │         │  │
│  │  └─────────────────────────┘   │  │      │ 动画     │         │  │
│  │                                 │  │      │         │         │  │
│  │  ┌─────────────────────────┐   │  │      └─────────┘         │  │
│  │  │                         │   │  │                           │  │
│  │  │ 用户输入内容...         │   │  │  ┌─────────────────────┐   │  │
│  │  │                         │   │  │  │ 状态文字            │   │  │
│  │  │                         │   │  │  │ "正在帮你怼..."     │   │  │
│  │  │                         │   │  │  └─────────────────────┘   │  │
│  │  └─────────────────────────┘   │  │                           │  │
│  │                                 │  │  ┌─────────────────────┐   │  │
│  │  ┌─────────────────────────┐   │  │  │ ▓▓▓▓▓▓▓░░░░ 50%     │   │  │
│  │  │    帮我怼               │   │  │  │ 进度条               │   │  │
│  │  └─────────────────────────┘   │  │  └─────────────────────┘   │  │
│  │                                 │  │                           │  │
│  └─────────────────────────────────┘  └───────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

#### 生成完成状态

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  ┌─────────────────────────────────┐  ┌───────────────────────────┐  │
│  │                                 │  │                           │  │
│  │  输入区                          │  │  嘟嘟动画区                 │  │
│  │                                 │  │                           │  │
│  │  ┌─────────────────────────┐   │  │      ┌─────────┐         │  │
│  │  │ 用户输入内容 (灰色背景)  │   │  │      │         │         │  │
│  │  └─────────────────────────┘   │  │      │ 嘟嘟    │         │  │
│  │                                 │  │      │ 爽了!   │         │  │
│  │  ✓ 已提交                       │  │      │ 叉腰笑  │         │  │
│  │                                 │  │      │         │         │  │
│  │                                 │  │      └─────────┘         │  │
│  │                                 │  │                           │  │
│  └─────────────────────────────────┘  └───────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  回复气泡 (风格边框色)                                        │    │
│  │  ┌────────────────────────────────────────────────────────┐  │    │
│  │  │ 回复内容逐字出现...                                     │  │    │
│  │  └────────────────────────────────────────────────────────┘  │    │
│  │                                                                │    │
│  │  ┌────────────────────────────────────────────────────────┐  │    │
│  │  │                      复制回复                           │  │    │
│  │  └────────────────────────────────────────────────────────┘  │    │
│  │                                                                │    │
│  │  [换个风格]  [再来一句]  [浏览话术库]  [分享]                    │    │
│  │                                                                │    │
│  │  ✓ "怼得漂亮！是不是爽多了？" (鼓励语Toast)                  │    │
│  │                                                                │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 3.3 模板库页（话术库）

#### 桌面端布局

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER                                                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  话术库标题 + 说明                                              │    │
│  │  "海量怼人金句，一键复制"                                        │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  搜索区域                                                       │    │
│  │  ┌────────────────────────────────────────────────────────┐   │    │
│  │  │ 🔍 搜索话术...                                         │   │    │
│  │  └────────────────────────────────────────────────────────┘   │    │
│  │                                                                │    │
│  │  分类标签: [全部] [职场] [恋爱] [家庭] [社交]                  │    │
│  │                                                                │    │
│  │  热门标签: 画饼  甩锅  冷暴力  借钱  催婚                       │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  话术卡片列表 (grid: 3列 desktop, 2列 tablet, 1列 mobile)      │    │
│  │                                                               │    │
│  │  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │    │
│  │  │ 场景: 领导画饼  │  │ 场景: 同事甩锅  │  │ 场景: 甲方刁难  │  │    │
│  │  │ ┌────────────┐ │  │ ┌────────────┐ │  │ ┌────────────┐ │  │    │
│  │  │ │回复内容预览 │ │  │ │回复内容预览 │ │  │ │回复内容预览 │ │  │    │
│  │  │ │...         │ │  │ │...         │ │  │ │...         │ │  │    │
│  │  │ └────────────┘ │  │ └────────────┘ │  │ └────────────┘ │  │    │
│  │  │ [硬刚] [阴阳]   │  │ [高情商]       │  │ [直接]         │  │    │
│  │  │        [复制]  │  │       [复制]   │  │      [复制]    │  │    │
│  │  └────────────────┘  └────────────────┘  └────────────────┘  │    │
│  │                                                               │    │
│  │  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │    │
│  │  │      ...       │  │      ...       │  │      ...       │  │    │
│  │  └────────────────┘  └────────────────┘  └────────────────┘  │    │
│  │                                                               │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  分页导航                                                      │    │
│  │  < 1 2 3 ... 10 >                                              │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

#### 话术库侧边栏（首页滑出）

```
┌──────────────────────────────┐
│  ┌─────────────────────────┐ │
│  │  话术库         [关闭]  │ │
│  └─────────────────────────┘ │
│  ┌─────────────────────────┐ │
│  │ 🔍 搜索话术...         │ │
│  └─────────────────────────┘ │
│                               │
│  [全部][职场][恋爱][家庭][社交]│
│                               │
│  ┌─────────────────────────┐ │
│  │                         │ │
│  │  热门标签               │ │
│  │  画饼  甩锅  冷暴力     │ │
│  │  借钱  催婚  PUA        │ │
│  │                         │ │
│  └─────────────────────────┘ │
│                               │
│  ┌─────────────────────────┐ │
│  │ 场景: 领导画饼           │ │
│  │ "我知道您很看重这个项目 │ │
│  │ ..."                    │ │
│  │ [硬刚][阴阳][高情商]    │ │
│  │                   [复制]│ │
│  └─────────────────────────┘ │
│                               │
│  ┌─────────────────────────┐ │
│  │ 场景: 同事甩锅           │ │
│  │ "这个不是我负责的..."   │ │
│  │ [阴阳][委婉]            │ │
│  │                   [复制]│ │
│  └─────────────────────────┘ │
│                               │
│  ┌─────────────────────────┐ │
│  │         ...             │ │
│  └─────────────────────────┘ │
│                               │
│  ──────────────────────────  │
│  免费: 20/20 条可用           │
└──────────────────────────────┘
```

---

### 3.4 设置页

#### 布局结构

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER                                                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  设置页面                                                      │    │
│  │  "个性化你的嘴替体验"                                          │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  设置卡片 1: 界面主题                                          │    │
│  │  ┌────────────────────────────────────────────────────────┐   │    │
│  │  │ 标题: 界面主题                                           │   │    │
│  │  │ 说明: 选择你喜欢的展示风格                               │   │    │
│  │  │                                                        │   │    │
│  │  │ ┌──────────┐  ┌──────────┐  ┌──────────┐              │   │    │
│  │  │ │  💬      │  │  📝      │  │  ✉️      │              │   │    │
│  │  │ │ 对话气泡 │  │ 便签云朵 │  │ 纸飞机   │              │   │    │
│  │  │ │ (免费)   │  │ (Pro)    │  │ (Pro)   │              │   │    │
│  │  │ │  ●      │  │  ○      │  │  ○      │              │   │    │
│  │  │ └──────────┘  └──────────┘  └──────────┘              │   │    │
│  │  └────────────────────────────────────────────────────────┘   │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  设置卡片 2: 嘟嘟皮肤                                          │    │
│  │  ┌────────────────────────────────────────────────────────┐   │    │
│  │  │ 标题: 嘟嘟皮肤                                           │   │    │
│  │  │                                                        │   │    │
│  │  │ ┌──────────┐  ┌──────────┐  ┌──────────┐              │   │    │
│  │  │ │ 🧡       │  │ ⚔️       │  │ 👤       │              │   │    │
│  │  │ │ 卡通风格 │  │ 二次元   │  │ 真人风格 │              │   │    │
│  │  │ │ (免费)   │  │ (Pro)    │  │ (Pro)   │              │   │    │
│  │  │ │  ●      │  │  ○      │  │  ○      │              │   │    │
│  │  │ └──────────┘  └──────────┘  └──────────┘              │   │    │
│  │  └────────────────────────────────────────────────────────┘   │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  设置卡片 3: 历史记录                                          │    │
│  │  ┌────────────────────────────────────────────────────────┐   │    │
│  │  │ 标题: 历史记录                                           │   │    │
│  │  │ 当前保存: 7天 / 30条                                     │   │    │
│  │  │                                                        │   │    │
│  │  │ [清空所有历史]                                          │   │    │
│  │  │ ⚠️ 此操作不可恢复                                       │   │    │
│  │  └────────────────────────────────────────────────────────┘   │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  关于                                                          │    │
│  │  版本: 1.0.0                                                   │    │
│  │  © 2026 AI嘴替                                                 │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 3.5 历史记录页

#### 布局结构

```
┌─────────────────────────────────────────────────────────────────────┐
│ HEADER                                                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  页面头部                                                       │    │
│  │  历史记录                                          [清空全部] │    │
│  │  共 12 条记录                                                   │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  日期分组: 今天                                                  │    │
│  │                                                               │    │
│  │  ┌─────────────────────────────────────────────────────────┐  │    │
│  │  │ 14:30                                                       │  │    │
│  │  │ ┌─────────────────┐  ┌─────────────────────────────┐   │  │    │
│  │  │ │ 对方说的:        │  │ 嘟嘟回复:                    │   │  │    │
│  │  │ │ "老板说今晚必须  │  │ "加班可以，加班费怎么算？"   │   │  │    │
│  │  │ │  加班..."        │  │ [高情商]                     │   │  │    │
│  │  │ └─────────────────┘  └─────────────────────────────┘   │  │    │
│  │  │                                        [复制] [删除]    │  │    │
│  │  └─────────────────────────────────────────────────────────┘  │    │
│  │                                                               │    │
│  │  ┌─────────────────────────────────────────────────────────┐  │    │
│  │  │ 11:20                                                       │  │    │
│  │  │ ...                                                         │  │    │
│  │  └─────────────────────────────────────────────────────────┘  │    │
│  │                                                               │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  日期分组: 昨天                                                  │    │
│  │  ...                                                           │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  日期分组: 更早                                                  │    │
│  │  ...                                                           │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 3.6 页面间导航关系

```
┌─────────────┐
│   首页      │
│  (主入口)   │
└──────┬──────┘
       │
       ├── [话术库按钮] ──→ 话术库侧边栏（滑出）
       │                    │
       │                    └── [选择一个话术] ──→ 复制并关闭
       │
       ├── [历史按钮] ──→ 历史记录页
       │                    │
       │                    ├── [复制] ──→ 复制成功Toast
       │                    └── [删除] ──→ 单条滑出删除
       │
       ├── [设置按钮] ──→ 设置页
       │                    │
       │                    ├── [界面主题切换] ──→ 变身魔法转场
       │                    ├── [嘟嘟皮肤切换] ──→ 变身魔法转场
       │                    └── [清空历史] ──→ 确认弹窗
       │
       └── [底部Tab - 移动端]
                           │
                           ├── [首页] ──→ 首页
                           ├── [话术库] ──→ 话术库页
                           ├── [历史] ──→ 历史记录页
                           └── [设置] ──→ 设置页
```

---

## 四、表单交互规范

### 4.1 输入校验规则

#### 实时校验（Input onChange）

| 字段 | 校验时机 | 规则 | 提示信息 |
|-----|---------|-----|---------|
| 用户输入 | 每字符输入 | 最大500字符 | 字数统计变红"500/500" |
| 用户输入 | 输入中 | 空内容 | placeholder: "粘贴对方说的话..." |
| 搜索框 | 超过2字符后 | 无特殊限制 | - |

#### 提交校验（点击"帮我怼"时）

| 字段 | 校验规则 | 错误提示 | 嘟嘟反应 |
|-----|---------|---------|---------|
| 输入内容 | 非空 | "说点啥呀~" | 无聊动画，摇晃手指 |
| 输入内容 | ≤500字符 | - | 继续生成流程 |
| 输入内容 | >500字符 | "太长啦，精简一点我才能帮你怼得更准" | 疑惑表情 |
| 剩余次数 | >0 | - | 继续生成流程 |
| 剩余次数 | =0 | 限流弹窗 | 沮丧表情 |

#### 校验反馈样式

```css
/* 错误状态 */
.input-wrapper.error {
  .input-field {
    border-color: #EF4444;
    background-color: #FEF2F2;
  }
  
  .error-message {
    display: block;
    color: #EF4444;
    font-size: 12px;
    margin-top: 6px;
    animation: shake 0.3s ease;
  }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

/* 警告状态 */
.input-wrapper.warning {
  .input-field {
    border-color: #F59E0B;
  }
  
  .warning-message {
    display: block;
    color: #F59E0B;
    font-size: 12px;
    margin-top: 6px;
  }
}

/* 成功状态 */
.input-wrapper.success {
  .input-field {
    border-color: #6BCB77;
  }
}
```

### 4.2 错误提示样式和位置

#### 错误提示类型

| 类型 | 显示位置 | 动画 | 持续时间 |
|-----|---------|-----|---------|
| Inline | 输入框下方 | 淡入+轻微抖动 | 直到修正 |
| Toast | 页面底部居中 | 从下弹出 | 4秒 |
| Modal | 页面居中 | 缩放淡入 | 手动关闭 |
| Tooltip | 输入框右侧 | 淡入 | Hover时显示 |

#### 错误提示层级

```css
/* 优先级: Inline > Toast > Modal */
.error-inline {
  z-index: var(--z-content);
}

.error-toast {
  z-index: var(--z-toast);
}

.error-modal {
  z-index: var(--z-modal);
}
```

### 4.3 表单分组和步骤引导

#### 表单分组

```html
<form class="main-form">
  <!-- 分组1: 输入 -->
  <fieldset class="form-group">
    <legend class="group-label">描述对方的原话</legend>
    <div class="input-wrapper">
      <textarea ...></textarea>
    </div>
  </fieldset>
  
  <!-- 分组2: 风格选择 -->
  <fieldset class="form-group">
    <legend class="group-label">选择怼人风格</legend>
    <div class="style-selector">
      ...
    </div>
  </fieldset>
  
  <!-- 分组3: 提交 -->
  <div class="form-actions">
    <button type="submit">帮我怼</button>
  </div>
</form>
```

### 4.4 自动保存和恢复

#### 保存时机

| 操作 | 保存时机 | 存储位置 |
|-----|---------|---------|
| 用户输入 | 停止输入500ms后 | localStorage |
| 风格选择 | 选择后立即 | localStorage |
| 主题偏好 | 切换后立即 | localStorage |
| 历史记录 | 生成完成后 | localStorage |

#### 恢复逻辑

```javascript
// 自动恢复用户输入
function restoreInput() {
  const savedInput = localStorage.getItem('zuiti_input');
  if (savedInput && savedInput.length > 0) {
    // 显示恢复提示
    showRestorePrompt(savedInput, () => {
      setInputValue(savedInput);
    });
  }
}

// 防抖保存
const saveInput = debounce((value) => {
  localStorage.setItem('zuiti_input', value);
}, 500);
```

---

## 五、动效规范

### 5.1 页面转场

#### 转场类型

| 类型 | 名称 | 使用场景 | 时长 | 缓动函数 |
|-----|-----|---------|-----|---------|
| Fade | 淡入淡出 | 默认页面切换 | 300ms | ease |
| Slide | 滑动 | 侧边栏滑入/滑出 | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scale | 缩放 | Modal弹窗 | 300ms | cubic-bezier(0.34, 1.56, 0.64, 1) |

#### CSS规格

```css
/* 淡入淡出 */
.page-enter {
  opacity: 0;
}

.page-enter-active {
  opacity: 1;
  transition: opacity 300ms ease;
}

.page-exit {
  opacity: 1;
}

.page-exit-active {
  opacity: 0;
  transition: opacity 300ms ease;
}

/* 滑动 */
.slide-enter {
  transform: translateX(100%);
}

.slide-enter-active {
  transform: translateX(0);
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-exit {
  transform: translateX(0);
}

.slide-exit-active {
  transform: translateX(100%);
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* 缩放 */
.scale-enter {
  opacity: 0;
  transform: scale(0.95);
}

.scale-enter-active {
  opacity: 1;
  transform: scale(1);
  transition: opacity 300ms ease, transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### 5.2 组件动效

#### 按钮反馈

```css
.btn {
  /* 点击反馈 */
  &:active:not(:disabled) {
    transform: scale(0.96);
    transition: transform 50ms ease;
  }
  
  /* 悬停 */
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    transition: transform 150ms ease;
  }
}

/* 生成按钮特殊效果 */
.btn-generate {
  /* 魔法波纹 */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
    transform: scale(0);
    opacity: 0;
    transition: transform 0.5s ease, opacity 0.5s ease;
  }
  
  &:active::before {
    transform: scale(2);
    opacity: 1;
  }
}
```

#### 卡片悬停

```css
.card {
  transition: transform 200ms ease, box-shadow 200ms ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  }
}
```

#### 列表加载

```css
/* 入场动画 - 交错 */
.list-item {
  opacity: 0;
  transform: translateY(20px);
  
  &.visible {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 300ms ease, transform 300ms ease;
  }
  
  /* 交错延迟 */
  &:nth-child(1) { transition-delay: 0ms; }
  &:nth-child(2) { transition-delay: 50ms; }
  &:nth-child(3) { transition-delay: 100ms; }
  &:nth-child(4) { transition-delay: 150ms; }
  &:nth-child(5) { transition-delay: 200ms; }
}
```

#### 文字逐字出现

```css
.typewriter-char {
  display: inline-block;
  opacity: 0;
  animation: typeChar 50ms forwards;
}

@keyframes typeChar {
  to {
    opacity: 1;
  }
}
```

### 5.3 减弱动画偏好

```css
/* 检测减弱动画偏好 */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  /* 禁用复杂动画效果 */
  .firefly,
  .golden-particles,
  .magic-ripple {
    display: none;
  }
  
  /* 页面切换直接切换 */
  .page-enter,
  .page-exit {
    opacity: 1;
    transform: none;
  }
  
  /* 嘟嘟动画静止 */
  .dudu-animation {
    animation: none !important;
  }
}
```

---

## 六、暗色模式适配

### 6.1 暗色模式配色方案

```css
/* 暗色模式变量 */
[data-theme="dark"] {
  /* 背景色 */
  --color-bg-primary: #1A1A2E;
  --color-bg-secondary: #16213E;
  --color-bg-tertiary: #0F3460;
  --color-bg-elevated: #1F2937;
  
  /* 文字色 */
  --color-text-primary: #F9FAFB;
  --color-text-secondary: #D1D5DB;
  --color-text-muted: #9CA3AF;
  
  /* 边框色 */
  --color-border: #374151;
  --color-border-light: #4B5563;
  
  /* 阴影调整 */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.4);
  
  /* 卡片 */
  --color-card-bg: #1F2937;
  
  /* 输入框 */
  --color-input-bg: #1F2937;
  --color-input-border: #374151;
  --color-input-focus-border: #B5838D;
  
  /* 主题色保持不变 */
  --color-primary: #B5838D;
  --color-primary-light: #D4A8B0;
  --color-primary-dark: #8E5A66;
}
```

### 6.2 组件暗色模式适配

#### 按钮

```css
[data-theme="dark"] {
  .btn-primary {
    background-color: #B5838D;
    color: #FFFFFF;
    /* 保持不变 */
  }
  
  .btn-secondary {
    background-color: #374151;
    color: #F9FAFB;
  }
  
  .btn-ghost {
    background-color: transparent;
    border-color: #4B5563;
    color: #D1D5DB;
    
    &:hover {
      background-color: #374151;
      border-color: #B5838D;
    }
  }
}
```

#### 输入框

```css
[data-theme="dark"] {
  .input-field {
    background-color: #1F2937;
    border-color: #374151;
    color: #F9FAFB;
    
    &::placeholder {
      color: #6B7280;
    }
    
    &:focus {
      border-color: #B5838D;
      background-color: #1F2937;
    }
    
    &.error {
      background-color: rgba(239, 68, 68, 0.1);
      border-color: #EF4444;
    }
  }
}
```

#### 卡片

```css
[data-theme="dark"] {
  .card {
    background-color: #1F2937;
    border-color: #374151;
    
    &.user {
      background-color: #B5838D;
      border-color: #B5838D;
      color: #FFFFFF;
    }
    
    &.assistant {
      background-color: #1F2937;
      border-color: #374151;
      color: #F9FAFB;
    }
  }
}
```

#### 导航

```css
[data-theme="dark"] {
  .header {
    background-color: #1F2937;
    border-bottom-color: #374151;
  }
  
  .bottom-tab {
    background-color: #1F2937;
    border-top-color: #374151;
    
    .tab-icon,
    .tab-label {
      color: #9CA3AF;
      
      &.active {
        color: #B5838D;
      }
    }
  }
}
```

#### 模态框

```css
[data-theme="dark"] {
  .modal {
    background-color: #1F2937;
  }
  
  .modal-header {
    border-bottom-color: #374151;
  }
  
  .modal-title {
    color: #F9FAFB;
  }
  
  .modal-overlay {
    background-color: rgba(0, 0, 0, 0.7);
  }
}
```

### 6.3 主题暗色模式变化规则

#### 对话气泡主题

| 元素 | 亮色模式 | 暗色模式 |
|-----|---------|---------|
| 背景 | #FFF5F2 → #FFF | #1A1A2E → #16213E |
| 用户气泡 | #B5838D | #8E5A66 |
| 嘟嘟气泡 | #FFFFFF, #E2E8F0边框 | #1F2937, #374151边框 |
| 文字 | #3D3544 | #F9FAFB |

#### 便签云朵主题

| 元素 | 亮色模式 | 暗色模式 |
|-----|---------|---------|
| 便签背景 | 彩色(#FFE4E4等) | 深色(#374151等) |
| 阴影 | rgba(0,0,0,0.08) | rgba(0,0,0,0.3) |
| 文字 | #3D3544 | #F9FAFB |

#### 纸飞机信封主题

| 元素 | 亮色模式 | 暗色模式 |
|-----|---------|---------|
| 信封背景 | #F5E6D3(牛皮纸) | #374151 |
| 蜡印颜色 | #C9A962 | #9CA3AF |
| 信纸 | #FFFAF5 | #F3F4F6 |
| 文字 | #3D3544 | #F9FAFB |

### 6.4 暗色模式切换

```javascript
// 暗色模式切换逻辑
const DarkModeManager = {
  STORAGE_KEY: 'zuiti_theme_mode',
  
  // 检测系统偏好
  getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },
  
  // 初始化
  init() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const mode = saved || this.getSystemPreference();
    this.apply(mode);
  },
  
  // 切换
  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    this.apply(next);
    localStorage.setItem(this.STORAGE_KEY, next);
  },
  
  // 应用
  apply(mode) {
    document.documentElement.setAttribute('data-theme', mode);
  }
};
```

---

## 附录：设计令牌汇总

### 颜色令牌

```css
:root {
  /* 主色 */
  --color-primary: #B5838D;
  --color-primary-light: #D4A8B0;
  --color-primary-dark: #8E5A66;
  --color-bg-primary: #FFFAF5;
  --color-bg-secondary: #FFFFFF;
  
  /* 文字色 */
  --color-text-primary: #3D3544;
  --color-text-secondary: #64748B;
  --color-text-muted: #94A3B8;
  
  /* 风格色 */
  --color-aggressive: #EF4444;  /* 硬刚 */
  --color-sarcastic: #8B5CF6;    /* 阴阳 */
  --color-emotional: #F59E0B;    /* 高情商 */
  --color-tactful: #EC4899;      /* 委婉 */
  --color-direct: #3B82F6;       /* 直接 */
  
  /* 功能色 */
  --color-success: #6BCB77;
  --color-error: #EF4444;
  --color-warning: #F59E0B;
  --color-info: #2563EB;
  
  /* 边框色 */
  --color-border: #E2E8F0;
  --color-border-light: #F1F5F9;
}
```

### 字体令牌

```css
:root {
  /* 字体族 */
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  --font-mono: 'SF Mono', 'Fira Code', monospace;
  
  /* 字号 */
  --text-xs: 12px;
  --text-sm: 13px;
  --text-base: 14px;
  --text-lg: 16px;
  --text-xl: 18px;
  --text-2xl: 20px;
  --text-3xl: 24px;
  --text-4xl: 30px;
  
  /* 行高 */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  
  /* 字重 */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

---

*文档结束*
