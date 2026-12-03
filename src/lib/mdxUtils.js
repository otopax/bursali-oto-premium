import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const LIBRARY_DIR = path.join(process.cwd(), 'src/content/library');
const FAULTS_DIR = path.join(process.cwd(), 'src/content/faults');
export const SUPPORTED_ARTICLE_LOCALES = ['tr', 'en', 'ru', 'uk', 'ar'];

export function getMdxFiles(dir) {
  try {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).filter((file) => {
      if (!file.endsWith('.mdx')) return false;
      try {
        return fs.statSync(path.join(dir, file)).isFile();
      } catch {
        return false;
      }
    });
  } catch (error) {
    console.error(`Error reading MDX files from ${dir}:`, error);
    return [];
  }
}

export function getAvailableArticleLocales(slug) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const available = [];

  const hasTr =
    fs.existsSync(path.join(LIBRARY_DIR, `${realSlug}.mdx`)) ||
    fs.existsSync(path.join(FAULTS_DIR, `${realSlug}.mdx`));
  if (hasTr) available.push('tr');

  for (const loc of SUPPORTED_ARTICLE_LOCALES) {
    if (loc === 'tr') continue;
    const hasLoc =
      fs.existsSync(path.join(LIBRARY_DIR, loc, `${realSlug}.mdx`)) ||
      fs.existsSync(path.join(FAULTS_DIR, loc, `${realSlug}.mdx`));
    if (hasLoc) available.push(loc);
  }

  return available;
}

export function getArticleBySlug(slug, dir = LIBRARY_DIR, locale = 'tr') {
  try {
    const realSlug = slug.replace(/\.mdx$/, '');
    const safeLocale = SUPPORTED_ARTICLE_LOCALES.includes(locale) ? locale : 'tr';

    if (safeLocale !== 'tr') {
      const localizedPath = path.join(dir, safeLocale, `${realSlug}.mdx`);
      if (fs.existsSync(localizedPath)) {
        const fileContents = fs.readFileSync(localizedPath, 'utf8');
        const { data, content } = matter(fileContents);
        return {
          slug: realSlug,
          frontmatter: data,
          content,
          resolvedLocale: safeLocale,
          isTranslated: true,
        };
      }
    }

    const defaultPath = path.join(dir, `${realSlug}.mdx`);
    if (!fs.existsSync(defaultPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(defaultPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug: realSlug,
      frontmatter: data,
      content,
      resolvedLocale: 'tr',
      isTranslated: safeLocale === 'tr',
    };
  } catch (error) {
    console.error(`Error reading article ${slug}:`, error);
    return null;
  }
}

export function getAllArticles(locale = 'tr') {
  const libraryFiles = getMdxFiles(LIBRARY_DIR);
  const faultFiles = getMdxFiles(FAULTS_DIR);

  const articles = [];

  libraryFiles.forEach((file) => {
    const article = getArticleBySlug(file, LIBRARY_DIR, locale);
    if (article) {
      articles.push({ ...article, type: 'library' });
    }
  });

  faultFiles.forEach((file) => {
    const article = getArticleBySlug(file, FAULTS_DIR, locale);
    if (article) {
      articles.push({ ...article, type: 'fault' });
    }
  });

  // Sort by date (newest first)
  return articles.sort((a, b) => {
    const dateA = new Date(a.frontmatter.date || '2000-01-01');
    const dateB = new Date(b.frontmatter.date || '2000-01-01');
    return dateB - dateA;
  });
}

export function getArticlesByBrand(brandSlug, locale = 'tr') {
  const allArticles = getAllArticles(locale);
  return allArticles.filter((article) => {
    if (!article.frontmatter.brand) return false;
    const articleBrandSlug = article.frontmatter.brand
      .toLowerCase()
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ş/g, 's')
      .replace(/ü/g, 'u')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return articleBrandSlug === brandSlug.toLowerCase();
  });
}

export function getArticleFromAnywhere(slug, locale = 'tr') {
  const availableLocales = getAvailableArticleLocales(slug);

  let article = getArticleBySlug(slug, LIBRARY_DIR, locale);
  if (article) {
    return { ...article, type: 'library', availableLocales };
  }

  article = getArticleBySlug(slug, FAULTS_DIR, locale);
  if (article) {
    return { ...article, type: 'fault', availableLocales };
  }

  return null;
}
