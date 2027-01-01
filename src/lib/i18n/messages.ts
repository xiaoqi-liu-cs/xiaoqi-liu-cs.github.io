export interface LocaleMessages {
  common: {
    copyToClipboard: string;
    copied: string;
  };
  navigation: {
    openMainMenu: string;
  };
  theme: {
    toggle: string;
  };
  profile: {
    email: string;
    click: string;
    send: string;
    sendEmail: string;
    researchInterests: string;
  };
  home: {
    about: string;
    news: string;
    selectedPublications: string;
    viewAll: string;
  };
  publications: {
    all: string;
    types: Record<'journal' | 'conference', string>;
    firstAuthor: string;
    year: string;
    abstract: string;
    bibtex: string;
    code: string;
    artifact: string;
    correspondingAuthor: string;
  };
  visitors: {
    title: string;
    mapLabel: string;
    total: string;
  };
  notFound: {
    title: string;
    backHome: string;
  };
  footer: {
    lastUpdated: string;
    desktopVersion: string;
    mobileVersion: string;
    builtWithPrism: string;
  };
}

const en: LocaleMessages = {
  common: {
    copyToClipboard: 'Copy to clipboard',
    copied: 'Copied',
  },
  navigation: {
    openMainMenu: 'Open main menu',
  },
  theme: {
    toggle: 'Switch between light and dark',
  },
  profile: {
    email: 'Email',
    click: 'Click',
    send: 'Send',
    sendEmail: 'Send Email',
    researchInterests: 'Research Interests',
  },
  home: {
    about: 'About',
    news: 'News',
    selectedPublications: 'Selected Publications',
    viewAll: 'View All',
  },
  publications: {
    all: 'All',
    types: { journal: 'Journals', conference: 'Conferences' },
    firstAuthor: 'First author',
    year: 'Year:',
    abstract: 'Abstract',
    bibtex: 'BibTeX',
    code: 'Code',
    artifact: 'Artifact',
    correspondingAuthor: 'Corresponding author',
  },
  visitors: {
    title: 'Visitors',
    mapLabel: 'World map with a dot for each country or region that visited this site',
    total: '{visits} visits from {places} countries and regions.',
  },
  notFound: {
    title: 'Page not found',
    backHome: 'Back to the home page',
  },
  footer: {
    lastUpdated: 'Last updated: ',
    desktopVersion: 'Desktop version',
    mobileVersion: 'Mobile version',
    builtWithPrism: 'Built with PRISM',
  },
};

const zh: LocaleMessages = {
  common: {
    copyToClipboard: '复制到剪贴板',
    copied: '已复制',
  },
  navigation: {
    openMainMenu: '打开主菜单',
  },
  theme: {
    toggle: '切换浅色/深色模式',
  },
  profile: {
    email: '邮箱',
    click: '点击固定',
    send: '发送',
    sendEmail: '发送邮件',
    researchInterests: '研究方向',
  },
  home: {
    about: '关于我',
    news: '动态',
    selectedPublications: '精选论文',
    viewAll: '查看全部',
  },
  publications: {
    all: '全部',
    types: { journal: '期刊', conference: '会议' },
    firstAuthor: '第一作者',
    year: '年份：',
    abstract: '摘要',
    bibtex: 'BibTeX',
    code: '代码',
    artifact: 'Artifact',
    correspondingAuthor: '通讯作者',
  },
  visitors: {
    title: '访客',
    mapLabel: '世界地图，每个访问过本站的国家或地区用一个圆点表示',
    total: '共 {visits} 次访问，来自 {places} 个国家和地区。',
  },
  notFound: {
    title: '页面不存在',
    backHome: '返回首页',
  },
  footer: {
    lastUpdated: '最近更新：',
    desktopVersion: '电脑版',
    mobileVersion: '手机版',
    builtWithPrism: '基于 PRISM 模板搭建',
  },
};

export const messages: Record<string, LocaleMessages> = {
  en,
  zh,
};

export function getMessages(locale: string): LocaleMessages {
  return messages[locale] || en;
}
