(() => {
  'use strict';
  const translations = {
    en: {
      name: 'Wanqi Bi', role: 'PhD Student', academicHomepage: 'Academic Homepage',
      skip: 'Skip to main content', profileLabel: 'Profile', homeLabel: 'Wanqi Bi’s academic homepage', navigationLabel: 'Main navigation', portrait: 'Portrait of Wanqi Bi',
      navAbout: 'About', navResearch: 'Research', navPublications: 'Publications', navProjects: 'Projects', navConferences: 'Conferences', navContact: 'Contact',
      kicker: 'Literature · Texts · Digital Humanities', about: 'About Me', research: 'Research Interests', publications: 'Publications', published: 'Published',
      underReview: 'Manuscripts Under Review', submitted: 'Under review', submittedTo: 'Submitted to', journalIndexing: 'Journal indexing:',
      projects: 'Research Projects', projectNote: 'Contributions to textual collation, bibliographical description, and the editing of classical texts.',
      conferences: 'Conference Participation', contact: 'Contact', contactNote: 'I welcome conversations about related research.', universityEmail: 'University email', personalEmail: 'Personal email',
      digitalHumanities: 'Digital Humanities', hanStudies: 'Han Literature & Philology', bookStudies: 'Book History & Literature', email: 'Email', builtWith: 'Built with',
      title: 'Wanqi Bi | Academic Homepage', description: 'Wanqi Bi is a PhD student in Chinese Language and Literature at the University of Macau. Research: digital humanities, Han literature and philology, book history and literature.'
    },
    zh: {
      name: '毕婉琪', role: '博士研究生', academicHomepage: '学术主页',
      skip: '跳至正文', profileLabel: '个人信息', homeLabel: '毕婉琪的学术主页', navigationLabel: '主导航', portrait: '毕婉琪的个人照片',
      navAbout: '个人简介', navResearch: '研究方向', navPublications: '学术成果', navProjects: '项目经历', navConferences: '学术会议', navContact: '联系我',
      kicker: '文学 · 文献 · 数字人文', about: '个人简介', research: '研究方向', publications: '学术成果', published: '已发表',
      underReview: '在投论文', submitted: '在投', submittedTo: '在投', journalIndexing: '期刊收录：',
      projects: '项目经历', projectNote: '曾参与古籍校勘、书目编纂与文献整理等工作。',
      conferences: '学术会议', contact: '联系我', contactNote: '欢迎就相关研究与我交流。', universityEmail: '学校邮箱', personalEmail: '个人邮箱',
      digitalHumanities: '数字人文', hanStudies: '两汉文学与文献学', bookStudies: '书籍史与书籍文学', email: '电子邮箱', builtWith: '基于',
      title: '毕婉琪 · 学术主页', description: '毕婉琪，澳门大学人文学院中国语言文学系博士研究生。研究方向为数字人文、两汉文学与文献学、书籍史与书籍文学。'
    }
  };
  const button = document.getElementById('language-toggle');
  if (!button) return;
  let language = 'en';
  function setLanguage(next, updateUrl) {
    language = next === 'zh' ? 'zh' : 'en';
    const strings = translations[language];
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-language]').forEach(element => {
      element.hidden = element.dataset.language !== language;
    });
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = strings[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
      element.setAttribute('aria-label', strings[element.dataset.i18nAria]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
      element.alt = strings[element.dataset.i18nAlt];
    });
    document.title = strings.title;
    document.querySelector('meta[name="description"]').content = strings.description;
    document.querySelector('meta[property="og:title"]').content = strings.title;
    document.querySelector('meta[property="og:description"]').content = strings.description;
    document.querySelector('meta[property="og:locale"]').content = language === 'zh' ? 'zh_CN' : 'en_US';
    button.textContent = language === 'en' ? '中文' : 'English';
    button.setAttribute('aria-label', language === 'en' ? 'Switch to Chinese' : 'Switch to English');
    button.setAttribute('aria-pressed', String(language === 'zh'));
    button.hidden = false;
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (language === 'zh') url.searchParams.set('lang', 'zh');
      else url.searchParams.delete('lang');
      window.history.replaceState(null, '', url);
    }
  }
  button.addEventListener('click', () => setLanguage(language === 'en' ? 'zh' : 'en', true));
  window.addEventListener('popstate', () => setLanguage(new URLSearchParams(window.location.search).get('lang'), false));
  setLanguage(new URLSearchParams(window.location.search).get('lang'), false);
})();
