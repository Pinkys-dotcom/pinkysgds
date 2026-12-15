import { readdir, readFile, writeFile } from 'node:fs/promises';

const dir = new URL('../blog/data/', import.meta.url);
const catalog = new URL('../src/lib/blog.ts', import.meta.url);
const start = '/* BEGIN RYZE GENERATED POSTS */';
const end = '/* END RYZE GENERATED POSTS */';
const anchor = 'export const blogPosts: BlogPost[] = [\n';

const listItem = /^(?:[-*+] |\d+\. )(.+)$/;
function blocks(markdown) {
  const result = [];
  let list = [];
  let paragraph = [];
  function flush() {
    if (paragraph.length) result.push({ type: 'p', text: paragraph.join(' ') });
    if (list.length) result.push({ type: 'ul', items: list });
    paragraph = [];
    list = [];
  }
  for (const raw of markdown.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trim();
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    const item = listItem.exec(line);
    if (heading) {
      flush();
      result.push({ type: heading[1].length <= 2 ? 'h2' : 'h3', text: heading[2] });
    } else if (item) {
      if (paragraph.length) flush();
      list.push(item[1]);
    } else if (!line) {
      flush();
    } else {
      if (list.length) flush();
      paragraph.push(line);
    }
  }
  flush();
  return result;
}

let names;
try {
  names = await readdir(dir, { withFileTypes: true });
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  names = [];
}
const original = await readFile(catalog, 'utf8');
const first = original.indexOf(start);
const last = original.indexOf(end);
if ((first < 0) !== (last < 0) || (first >= 0 && last < first)) throw new Error('Malformed generated section');
const manual = first < 0 ? original : original.slice(0, first) + original.slice(last + end.length + 1);
if (manual.split(anchor).length !== 2) throw new Error('Pinky’s blog catalog changed; review before publishing');
const slugs = new Set([...manual.matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]));
const posts = [];
for (const name of names.filter((entry) => entry.isFile() && entry.name.endsWith('.json')).map((entry) => entry.name).sort()) {
  const article = JSON.parse(await readFile(new URL(encodeURIComponent(name), dir), 'utf8'));
  if (article.status !== 'published') continue;
  const { slug, title, body_markdown: markdown, published_at: published } = article;
  const description = article.meta_description || article.excerpt;
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || name !== slug + '.json' || slugs.has(slug)) throw new Error('Invalid or duplicate article slug in ' + name);
  if (![title, description, markdown].every((value) => typeof value === 'string' && value.trim()) || typeof published !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(published) || !Number.isFinite(Date.parse(published))) throw new Error('Missing article content or publication date in ' + name);
  const content = blocks(markdown);
  if (!content.length) throw new Error('No readable article content in ' + name);
  slugs.add(slug);
  posts.push({ slug, title, description, date: published.slice(0, 10), content });
}
const generated = posts.length ? start + '\n' + posts.map((post) => JSON.stringify(post, null, 2) + ',\n').join('') + end + '\n' : '';
const next = manual.replace(anchor, () => anchor + generated);
if (next !== original) await writeFile(catalog, next);
console.log('Converted %d approved articles for Pinky’s blog', posts.length);
