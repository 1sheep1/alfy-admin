import { reactive } from 'vue';

export type ContentResource =
  | 'articles'
  | 'banners'
  | 'cases'
  | 'pages'
  | 'partners'
  | 'products'
  | 'scenes'
  | 'technologies';

export type ContentStatus = 'draft' | 'offline' | 'published';

export type HomeSectionKey =
  | 'about'
  | 'applications'
  | 'cases'
  | 'news'
  | 'partners'
  | 'proof'
  | 'technology';

export interface HomeSection {
  buttonLink: string;
  buttonText: string;
  description: string;
  enabled: boolean;
  eyebrow: string;
  highlight: string;
  id?: number;
  image: string;
  imageMediaId?: number;
  key: HomeSectionKey;
  label: string;
  mobileImage: string;
  mobileMediaId?: number;
  sortOrder?: number;
  title: string;
  updatedAt: string;
  version?: number;
}

export interface ContentItem {
  backgroundActionLink: string;
  category: string;
  categoryId?: number;
  categoryIds?: number[];
  contentHtml?: string;
  cover: string;
  coverMediaId?: number;
  createdAt: string;
  eyebrow: string;
  featured: boolean;
  highlightTitle: string;
  homePinned: boolean;
  homeSortOrder: number;
  id: number;
  mobileCover: string;
  mobileMediaId?: number;
  primaryActionLabel: string;
  primaryActionLink: string;
  raw?: Record<string, any>;
  resource: ContentResource;
  secondaryActionLabel: string;
  secondaryActionLink: string;
  seoDescription: string;
  seoKeywords: string;
  seoTitle: string;
  showOnHome: boolean;
  slug: string;
  sortOrder: number;
  status: ContentStatus;
  summary: string;
  title: string;
  updatedAt: string;
  version?: number;
}

export interface Inquiry {
  assignee: string;
  company: string;
  createdAt: string;
  email: string;
  followUp: string;
  id: number;
  inquiryNo?: string;
  message: string;
  name: string;
  phone: string;
  source: string;
  status: 'CLOSED' | 'CONTACTED' | 'NEW' | 'QUALIFIED' | 'SPAM';
  type: string;
}

export interface MediaAsset {
  alt: string;
  createdAt: string;
  id: number;
  mimeType?: string;
  name: string;
  previewSourceUrl?: string;
  size: string;
  sourceUrl?: string;
  type: 'document' | 'image' | 'video';
  url: string;
}

export interface RedirectRule {
  enabled: boolean;
  hitCount?: number;
  id: number;
  lastHitAt?: null | string;
  note?: string;
  preserveQuery?: boolean;
  source: string;
  sourceHost?: string;
  statusCode?: 301 | 308;
  target: string;
  updatedAt: string;
  version?: number;
}

export interface CmsState {
  content: ContentItem[];
  homePage: {
    sections: HomeSection[];
    updatedAt: string;
  };
  inquiries: Inquiry[];
  media: MediaAsset[];
  redirects: RedirectRule[];
  schemaVersion: number;
  settings: {
    address: string;
    email: string;
    icp: string;
    phone: string;
    siteDescription: string;
    siteName: string;
  };
}

export const resourceMeta: Record<
  ContentResource,
  { categories: string[]; description: string; label: string }
> = {
  banners: {
    categories: ['首页主视觉', '活动推广'],
    description: '维护首页首屏主题、图片、跳转链接与展示顺序',
    label: '首页 Banner',
  },
  products: {
    categories: ['粉体/分散体', '气凝胶毡/板', '气凝胶涂料', '配套体系'],
    description: '维护产品资料、技术参数、应用关联与发布状态',
    label: '产品',
  },
  scenes: {
    categories: ['建筑节能', '工业节能', '石油石化', '新能源'],
    description: '维护应用场景、客户痛点和推荐产品',
    label: '应用场景',
  },
  cases: {
    categories: ['建筑节能', '工业节能', '联合创新'],
    description: '维护案例封面、摘要、正文、关联产品与发布状态',
    label: '案例',
  },
  technologies: {
    categories: ['核心工艺', '研发平台', '检测能力'],
    description: '维护已验证技术能力和研发平台资料',
    label: '技术',
  },
  articles: {
    categories: ['公司新闻', '行业资讯', '技术文章'],
    description: '维护新闻稿、置顶内容、发布时间和 SEO 信息',
    label: '新闻文章',
  },
  partners: {
    categories: ['高校科研', '产业伙伴', '工程伙伴'],
    description: '维护已授权展示的合作伙伴和品牌标识',
    label: '合作伙伴',
  },
  pages: {
    categories: ['商务合作', '关于我们', '招聘'],
    description: '维护合作、公司简介与招聘等固定页面内容',
    label: '单页',
  },
};

const defaultHomeSections: HomeSection[] = [
  {
    buttonLink: '/about',
    buttonText: '企业介绍',
    description:
      '源自中南大学粉末冶金全国重点实验室，十余年技术积淀，新一代常压干燥技术的产业化践行者。',
    enabled: true,
    eyebrow: '关于我们',
    highlight: '成果转化核心平台',
    image: '/images/university.jpeg',
    key: 'about',
    label: '关于我们',
    mobileImage: '/images/university.jpeg',
    title: '中南大学气凝胶',
    updatedAt: '',
  },
  {
    buttonLink: '',
    buttonText: '',
    description: '首页顶部四项核心能力与信任信息。',
    enabled: true,
    eyebrow: '核心优势',
    highlight: '',
    image: '',
    key: 'proof',
    label: '核心优势',
    mobileImage: '',
    title: '科研、技术、服务与客户验证',
    updatedAt: '',
  },
  {
    buttonLink: '/applications',
    buttonText: '查看更多',
    description: '展示已发布并推荐到首页的应用场景。',
    enabled: true,
    eyebrow: '应用场景',
    highlight: '',
    image: '',
    key: 'applications',
    label: '应用场景',
    mobileImage: '',
    title: '让材料进入真实场景',
    updatedAt: '',
  },
  {
    buttonLink: '/applications',
    buttonText: '查看更多',
    description: '置顶案例显示为大卡片，其余案例按首页顺序展示。',
    enabled: true,
    eyebrow: '典型案例',
    highlight: '',
    image: '',
    key: 'cases',
    label: '典型案例',
    mobileImage: '',
    title: '用数据说话的标杆项目',
    updatedAt: '',
  },
  {
    buttonLink: '/technology',
    buttonText: '与技术团队交流',
    description:
      '突破传统超临界工艺的高投入、高能耗、难连续生产瓶颈，让气凝胶实现绿色、低成本、规模化生产。',
    enabled: true,
    eyebrow: '技术研发',
    highlight: '干燥技术',
    image: '/images/research-institute.jpg',
    key: 'technology',
    label: '技术研发',
    mobileImage: '/images/research-institute.jpg',
    title: '新一代常压',
    updatedAt: '',
  },
  {
    buttonLink: '/cooperation',
    buttonText: '了解合作',
    description:
      '奥飞新材与立邦、三一、中化学、中国建筑等头部企业已建立深度合作。',
    enabled: true,
    eyebrow: '合作伙伴',
    highlight: '',
    image: '',
    key: 'partners',
    label: '合作伙伴',
    mobileImage: '',
    title: '连接产业伙伴，共建应用生态',
    updatedAt: '',
  },
  {
    buttonLink: '/news',
    buttonText: '进入新闻中心',
    description: '展示已发布并推荐到首页的企业新闻、行业资讯与技术文章。',
    enabled: true,
    eyebrow: '新闻资讯',
    highlight: '',
    image: '',
    key: 'news',
    label: '新闻资讯',
    mobileImage: '',
    title: '关注气凝胶产业最新进展',
    updatedAt: '',
  },
];

function createInitialState(): CmsState {
  return {
    content: [],
    homePage: {
      // 空库首次配置时保留固定首页区块模板；保存后立即以 API 数据为准。
      sections: structuredClone(defaultHomeSections),
      updatedAt: '',
    },
    inquiries: [],
    media: [],
    redirects: [],
    schemaVersion: 3,
    settings: {
      address: '',
      email: '',
      icp: '',
      phone: '',
      siteDescription: '',
      siteName: '',
    },
  };
}

export const cmsState = reactive<CmsState>(createInitialState());
