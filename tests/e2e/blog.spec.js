// The blog: search, category filter, shareable addresses and the links inside cards.
// Counts come from the page itself, so the tests keep passing as posts are added.

const { test, expect } = require('./fixtures');
const { navigateViaMenu, waitForReady } = require('./helpers');

const visibleCards = '.js-blog-card:visible';

async function openBlog(page, query = '') {
  await page.goto('/blog/' + query);
  await waitForReady(page);
  // The reveal is animated, and a field can't take focus until it is visible.
  await expect(page.locator('#blog-search')).toBeVisible();
}

test('choosing a category filters the posts, and the address can be shared', async ({ page }) => {
  await openBlog(page);
  const total = await page.locator('.js-blog-card').count();
  const events = await page.locator('.js-blog-card[data-category="events"]').count();
  expect(events).toBeGreaterThan(0);

  await page.getByRole('radio', { name: 'Events' }).check();
  await expect(page.locator(visibleCards)).toHaveCount(events);
  await expect(page.locator('.js-blog-count')).toHaveText(`Showing ${events} of ${total} posts`);
  await expect(page).toHaveURL(/\/blog\/\?category=events$/);

  await page.reload();
  await waitForReady(page);
  await expect(page.getByRole('radio', { name: 'Events' })).toBeChecked();
  await expect(page.locator(visibleCards)).toHaveCount(events);
});

test('search ignores case and accents, and has an empty state', async ({ page }) => {
  await openBlog(page);
  const total = await page.locator('.js-blog-card').count();

  await page.fill('#blog-search', 'fōsdem');
  await expect(page.locator(visibleCards).first()).toContainText('FOSDEM');
  // The large slot is only for the latest post on the unfiltered list.
  await expect(page.locator('.blog-card--lead')).toHaveCount(0);

  await page.fill('#blog-search', 'zzzz-no-such-post');
  await expect(page.locator(visibleCards)).toHaveCount(0);
  await expect(page.locator('.js-blog-empty')).toBeVisible();

  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator(visibleCards)).toHaveCount(total);
  await expect(page.locator('.blog-card--lead')).toHaveCount(1);
  await expect(page.locator('#blog-search')).toBeFocused();
  await expect(page).toHaveURL(/\/blog\/$/);
});

test('a filtered list survives opening a post and going back', async ({ page }) => {
  await page.goto('/');
  await waitForReady(page);
  await navigateViaMenu(page, 'Blog');
  await expect(page.locator('#blog-search')).toBeVisible();
  await waitForReady(page);
  await page.getByRole('radio', { name: 'Events' }).check();
  await expect(page).toHaveURL(/category=events/);
  const shown = await page.locator(visibleCards).count();

  await page.locator(`${visibleCards} .blog-card__title a`).first().click();
  await expect(page.locator('.single-post')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/category=events/);
  await expect(page.locator(visibleCards)).toHaveCount(shown);
});

test('the category link on a post opens the filtered blog', async ({ page }) => {
  await page.goto('/blog/fosdem-24');
  await waitForReady(page);
  await page.locator('.hero .category').click();
  await expect(page).toHaveURL(/\/blog\/\?category=events$/);
  await expect(page.getByRole('radio', { name: 'Events' })).toBeChecked();
});

test('old News addresses redirect to the blog', async ({ request }) => {
  for (const [from, to] of [
    ['/news/', '/blog/'],
    ['/news/fosdem-24', '/blog/fosdem-24'],
    ['/news/soocon-24', '/blog/soocon-24'],
  ]) {
    const html = await (await request.get(from)).text();
    expect(html).toContain(`url=https://womenofopensource.org${to}"`);
  }
});
