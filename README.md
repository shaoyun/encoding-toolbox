# 编码工具箱 🛠️

一个基于 Next.js 和 React 构建的现代化在线编码解码工具集合，提供简洁美观的界面和强大的功能。

![编码工具箱](https://img.shields.io/badge/编码工具箱-v1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.0.4-black.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38B2AC.svg)

## ✨ 功能特性

### 🔤 Base64 编解码工具
- **双向转换**：支持文本到 Base64 编码和 Base64 到文本解码
- **中文支持**：完美支持中文、英文、数字和各种特殊字符
- **智能模式切换**：一键切换编码/解码模式，支持输入输出内容互换
- **实时字符统计**：显示输入输出内容的字符数量
- **转换历史**：记录最近5次转换操作，方便回顾和复用
- **快速测试**：提供常用文本的快速测试功能
- **一键复制**：支持一键复制转换结果
- **错误处理**：智能错误提示和异常处理

### 🔐 MD5 哈希加密工具
- **MD5 加密**：将任意文本转换为 MD5 哈希值
- **隐私保护**：支持隐藏输入内容显示（密码模式）
- **加密历史**：记录最近5次加密操作，便于管理
- **快速测试**：内置常用文本的快速测试功能
- **完整性验证**：常用于数据完整性验证和文件校验
- **一键复制**：支持复制 MD5 哈希值
- **安全提示**：提供 MD5 安全性相关的使用建议

### 📱 二维码生成工具
- **手动生成**：输入文本后点击按钮生成二维码，避免频繁生成
- **多种纠错级别**：支持 L、M、Q、H 四种纠错级别，适应不同使用环境
- **高质量输出**：生成高分辨率二维码，支持打印使用
- **下载功能**：一键下载 PNG 格式二维码图片
- **剪贴板复制**：支持将二维码图片复制到剪贴板
- **生成历史**：记录最近5次生成记录，便于重复使用
- **快速测试**：内置网址、邮箱、电话、WiFi等常用格式预设
- **智能验证**：自动验证输入长度和格式，防止生成失败

## 🎨 界面特色

- **现代化设计**：采用 shadcn/ui 组件库，界面简洁美观
- **响应式布局**：完美适配桌面端和移动端设备
- **深色模式支持**：支持明暗主题切换
- **渐变背景**：使用渐变色彩提升视觉体验
- **直观导航**：顶部导航栏支持功能快速切换
- **移动端优化**：移动端提供折叠式导航菜单

## 🚀 技术栈

- **前端框架**：Next.js 14 (App Router)
- **UI 库**：React 18
- **类型安全**：TypeScript 5
- **样式方案**：TailwindCSS 3.3
- **组件库**：shadcn/ui
- **图标库**：Lucide React
- **构建工具**：Next.js 内置构建系统
- **容器化**：Docker & Docker Compose

## 📦 项目结构

```
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式和主题变量
│   ├── layout.tsx         # 根布局组件
│   └── page.tsx           # 主页面（路由入口）
├── components/            # React 组件
│   ├── layout/           # 布局相关组件
│   │   └── header.tsx    # 顶部导航栏
│   ├── ui/               # shadcn/ui 基础组件
│   │   ├── button.tsx    # 按钮组件
│   │   ├── card.tsx      # 卡片组件
│   │   ├── input.tsx     # 输入框组件
│   │   ├── label.tsx     # 标签组件
│   │   └── textarea.tsx  # 文本域组件
│   ├── base64-converter.tsx  # Base64 编解码组件
│   ├── md5-hasher.tsx       # MD5 加密组件
│   └── qr-code-generator.tsx # 二维码生成组件
├── lib/                  # 工具函数
│   └── utils.ts          # 通用工具函数
├── public/               # 静态资源
├── package.json          # 项目依赖配置
├── tailwind.config.js    # TailwindCSS 配置
├── tsconfig.json         # TypeScript 配置
├── Dockerfile.simple     # Docker 构建配置
├── docker-compose.yml    # Docker Compose 配置
├── next.config.js        # Next.js 配置（包含 Docker 优化）
└── README.md            # 项目说明文档
```

## 🛠️ 安装和运行

### 环境要求
- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- Docker（可选，用于容器化部署）

### 本地开发

#### 安装依赖
```bash
npm install
# 或
yarn install
```

#### 开发模式运行
```bash
npm run dev
# 或
yarn dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

#### 生产构建
```bash
npm run build
npm start
# 或
yarn build
yarn start
```

### Docker 部署

#### 使用 Docker Compose（推荐）
```bash
# 构建并启动服务
docker-compose up -d

# 停止服务
docker-compose down

# 重新构建并启动
docker-compose up --build -d
```

#### 使用 Docker 命令
```bash
# 构建镜像
docker build -f Dockerfile.simple -t encoding-toolbox .

# 运行容器
docker run -d -p 3000:3000 --name encoding-toolbox encoding-toolbox

# 停止容器
docker stop encoding-toolbox

# 重新启动容器
docker start encoding-toolbox

# 查看容器日志
docker logs encoding-toolbox
```

部署完成后，访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📖 使用说明

### Base64 编解码
1. **编码模式**：在输入框中输入普通文本，点击"编码"按钮生成 Base64 编码
2. **解码模式**：点击"切换模式"按钮切换到解码模式，输入 Base64 编码，点击"解码"按钮还原文本
3. **快速操作**：
   - 使用"快速测试"中的预设文本进行测试
   - 点击复制按钮复制结果
   - 查看"转换历史"回顾之前的操作

### MD5 加密
1. 在输入框中输入要加密的文本内容
2. 点击"生成 MD5"按钮生成哈希值
3. **隐私保护**：点击眼睛图标可以隐藏输入内容
4. **快速操作**：
   - 使用"快速测试"中的常用文本
   - 点击复制按钮复制 MD5 值
   - 查看"加密历史"管理之前的加密记录

### 二维码生成
1. 在输入框中输入要生成二维码的文本内容
2. 点击"生成二维码"按钮生成预览
3. **纠错级别**：可以选择不同的纠错级别以适应使用环境
4. **快速操作**：
   - 使用"快速测试"中的预设格式（网址、邮箱、电话、WiFi等）
   - 点击"复制"按钮将二维码复制到剪贴板
   - 点击"下载"按钮保存高分辨率PNG图片
   - 查看"生成历史"重复使用之前的二维码

## 🔧 自定义配置

### 主题定制
在 `app/globals.css` 中修改 CSS 变量来自定义主题颜色：

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  /* 更多主题变量... */
}
```

### 组件扩展
所有 UI 组件都基于 shadcn/ui，可以轻松扩展和自定义：

```bash
# 添加新的 shadcn/ui 组件
npx shadcn-ui@latest add [component-name]
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进这个项目！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## � Docker 特性

- **多阶段构建**：优化镜像大小和构建效率
- **生产优化**：使用 Next.js standalone 输出模式
- **安全配置**：非 root 用户运行，最小权限原则
- **快速部署**：一键启动完整应用环境
- **容器管理**：支持 Docker Compose 编排

## 📝 开发计划

- [ ] 添加 URL 编解码功能
- [ ] 添加 SHA-256 哈希加密
- [ ] 添加 JWT Token 解析工具
- [ ] 添加 JSON 格式化工具
- [x] 添加二维码生成器
- [ ] 支持文件上传和批量处理
- [ ] 添加更多主题选项
- [ ] 国际化支持
- [x] Docker 容器化部署

## ⚠️ 安全提示

- **MD5 安全性**：MD5 已被发现存在碰撞漏洞，不建议用于安全敏感的场景
- **密码存储**：对于密码存储等安全用途，建议使用 SHA-256 或更安全的哈希算法
- **数据隐私**：所有处理都在客户端进行，不会向服务器发送任何数据

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [shadcn/ui](https://ui.shadcn.com/) - UI 组件库
- [TailwindCSS](https://tailwindcss.com/) - CSS 框架
- [Lucide](https://lucide.dev/) - 图标库

---

如果这个项目对你有帮助，请给它一个 ⭐️！