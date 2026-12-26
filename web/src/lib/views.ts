// Template contexts for the data-driven pages, built the same way as the Django views in
// formatter/views.py (blog_list, blog_detail, blog_category). Model methods the templates call are precomputed here.
import { table, type Row } from './db';
import { staticPosts } from './static-posts';

const POSTS_PER_PAGE = 10;

// ---------------------------------------------------------------- blog

/** Supabase posts plus the Markdown posts in src/content/blog, newest first. */
async function blogData() {
  const categories = [...await table('formatter_blogcategory', 'name.asc')];
  const posts = (await table('formatter_blogpost', 'published_at.desc')).filter((p) => p.published);

  for (const post of staticPosts()) {
    let category = categories.find((c) => c.slug === post.category_slug);
    if (!category) {
      category = { id: `static:${post.category_slug}`, name: post.category_name, slug: post.category_slug, description: '' };
      categories.push(category);
    }
    posts.push({ ...post, category_id: category.id });
  }
  categories.sort((a, b) => a.name.localeCompare(b.name));
  posts.sort((a, b) => (a.published_at < b.published_at ? 1 : a.published_at > b.published_at ? -1 : 0));

  const byId = new Map(categories.map((c) => [c.id, { ...c, posts: [] as Row[] }]));
  const enriched = posts.map((p) => ({
    ...p,
    category: byId.get(p.category_id),
    get_absolute_url: `/blog/${p.slug}/`,
    get_tags_list: String(p.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
  }));
  for (const p of enriched) p.category?.posts.push(p);
  return { categories: [...byId.values()], posts: enriched };
}

function paginate<T>(items: T[], number: number, baseUrl: string) {
  const numPages = Math.max(1, Math.ceil(items.length / POSTS_PER_PAGE));
  const url = (n: number) => (n === 1 ? baseUrl : `${baseUrl}page/${n}/`);
  return {
    object_list: items.slice((number - 1) * POSTS_PER_PAGE, number * POSTS_PER_PAGE),
    number,
    paginator: { num_pages: numPages },
    has_previous: number > 1,
    has_next: number < numPages,
    has_other_pages: numPages > 1,
    previous_page_number: number - 1,
    next_page_number: number + 1,
    previous_page_url: url(number - 1),
    next_page_url: url(number + 1),
  };
}

export async function blogListPages() {
  const { categories, posts } = await blogData();
  const pages: { url: string; context: Row }[] = [];
  const addListing = (list: Row[], baseUrl: string, extra: Row) => {
    const numPages = Math.max(1, Math.ceil(list.length / POSTS_PER_PAGE));
    for (let n = 1; n <= numPages; n++) {
      pages.push({
        url: n === 1 ? baseUrl : `${baseUrl}page/${n}/`,
        context: { page_obj: paginate(list, n, baseUrl), categories, total_posts: posts.length, ...extra },
      });
    }
  };
  addListing(posts, '/blog/', {});
  for (const category of categories) {
    addListing(category.posts, `/blog/category/${category.slug}/`, { category, current_category: category.slug });
  }
  return pages;
}

export async function blogDetailPages() {
  const { posts } = await blogData();
  return posts.map((post, i) => ({
    url: `/blog/${post.slug}/`,
    context: {
      post,
      related_posts: posts.filter((p) => p.category_id === post.category_id && p.id !== post.id).slice(0, 3),
      // posts are newest first: the previous (older) post comes after, the next (newer) one before.
      previous_post: posts.slice(i + 1).find((p) => p.published_at < post.published_at),
      next_post: [...posts.slice(0, i)].reverse().find((p) => p.published_at > post.published_at),
    },
  }));
}
