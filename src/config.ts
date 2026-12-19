import type {
  ExpressiveCodeConfig,
  LicenseConfig,
  NavBarConfig,
  ProfileConfig,
  SiteConfig,
} from "./types/config";

// 网站名称和界面语言。主色 hue 取值 0 至 360。
export const siteConfig: SiteConfig = {
  title: "杰梦舒的成长站",
  subtitle: "技术博客与随笔",
  lang: "zh_CN",
  themeColor: { hue: 250, fixed: false },
  banner: {
    enable: true,
    src: "assets/images/banner.png",
    position: "center",
    credit: { enable: false, text: "", url: "" },
  },
  toc: { enable: true, depth: 2 },
  favicon: [],
};

// 点击左上角站名回到首页。这里的分类名应与文章的 category 完全相同。
export const navBarConfig: NavBarConfig = {
  links: [
    { name: "技术博客", url: "/archive/?category=" + encodeURIComponent("技术博客"), external: false },
    { name: "随笔", url: "/archive/?category=" + encodeURIComponent("随笔"), external: false },
    { name: "关于我", url: "/about/", external: false },
  ],
};

// 左侧个人名片。以 / 开头的头像路径对应 public 目录。
export const profileConfig: ProfileConfig = {
  avatar: "/legacy/avatar.png",
  name: "杰梦舒",
  bio: "在探索中求知，在记录中成长",
  links: [
    { name: "GitHub", icon: "fa6-brands:github", url: "https://github.com/Li-Chengxun" },
  ],
};

// 未指定文章授权方式，暂不在文末添加许可声明。
export const licenseConfig: LicenseConfig = {
  enable: false,
  name: "CC BY-NC-SA 4.0",
  url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
  theme: "github-dark",
};
