# Contributing a blog post

Blog posts live in this folder. Each post is one Markdown file, and anyone can open a pull request to add one. Not sure where to start? Members can ask in the members' forum for someone to mentor them through it.

## How to add a post

1. **Create a file** named `YYYY-MM-DD-short-title.md`, such as `2027-01-12-my-first-pull-request.md`. The last part becomes the address: `/blog/my-first-pull-request`.
2. **Copy the template** below and fill in your details.
3. **Add a photo** to `docs/images/blog/`. Landscape works best, around 1600 pixels wide and under 500 KB. If you don't have one, delete the `featured_image` line and we'll show our swirl artwork.
4. **Open a pull request**, and we'll review it with you.

A post with a date in the future won't appear until the site is next updated after that date.

## Template

```markdown
---
title: How I made my first pull request
date: 2027-01-12
category: perspectives
description: One or two sentences, shown on the blog page and when the post is shared.
featured_image: /images/blog/my-first-pull-request.jpg
authors: [ada-lovelace]
---

Write your post here.
```

| Field | Needed? | What it's for |
| --- | --- | --- |
| `title` | Yes | The title of your post |
| `date` | Yes | The date it's published |
| `category` | Yes | One of `news`, `events`, `community-spotlight`, `resources` or `perspectives` |
| `description` | Yes | A short summary |
| `featured_image` | Ideally | The main photo |
| `authors` | Ideally | Who wrote it (see below). Without it, the author is shown as Women of Open Source |
| `features` | No | People the post is about, such as `[grace-hopper]`. They need a speaker profile |
| `tags` | No | Extra words people might search for, such as `[mentoring, git]` |

If you add a photo within the post, describe it for people who can't see it: `![Four people around a laptop](/images/blog/laptop.jpg)`.

## Adding yourself as the author

**If you have a speaker profile**, use the `slug` from your file in [`docs/_speakers/`](../_speakers/). Your name, photo and tagline come from your profile, and the post is listed on your speaker page.

**If you don't**, we'd love you to [add one](../_speakers/README.md). If you'd rather not, create `docs/_data/authors/your-name.yml` and use `your-name` as the author:

```yaml
name: Ada Lovelace
tagline: Mathematician and the first programmer  # optional
photo: /images/blog/ada-lovelace.jpg             # optional
website: https://example.com                     # optional
```

## Writing about other people

Get a clear yes from everyone you name, quote or picture before you open your pull request, as pull requests are public too. Conversations in our community are confidential, so please don't share anything from them without permission. See our [Code of Conduct](https://womenofopensource.org/code-of-conduct/).
