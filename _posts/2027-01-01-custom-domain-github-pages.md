---
title: "Give Your GitHub Pages Site Its Own Domain"
description: "How I bought a domain from Cloudflare, connected it to my free GitHub Pages site, and set up visitor counts and Google Search."
pillar: homelab
cover_alt: "Illustration of a web page with a green address bar, on a platform with a globe, a bar chart and a magnifying glass, joined by glowing green lines"
---

# Give Your GitHub Pages Site Its Own Domain

GitHub Pages hosts a website for free, but the address it gives you ends in `github.io`. Mine was `bentay85.github.io`. Today I moved this blog to `printpromptplay.com`, and the hosting is still free.

Most of the work is filling in forms, but it isn't obvious what goes in them. This post covers the whole job: buying the domain, connecting it, counting visitors and telling Google about the new address.

## What you need

- **A website on GitHub Pages** that already works. Mine is built with Jekyll, the site builder that GitHub Pages uses.
- **A free Cloudflare account.** [Cloudflare sells domains](https://domains.cloudflare.com/) and also runs the settings that connect them to your site.
- **About US$11 a year** for a `.com`. Mine cost $11.17, and it renews at the same price.
- **A Google account**, for [Google Search Console](https://search.google.com/search-console).

## How it works

Computers find each other by number, not by name. The Domain Name System (DNS) is the internet's address book: it turns a name like `printpromptplay.com` into the number of the computer that holds the site. Each entry is called a record, and you will add three kinds:

| Record | What it says |
| --- | --- |
| `A` and `AAAA` | This name is at this numbered address. `AAAA` is for the newer, longer kind of number. |
| `CNAME` | This name is another name for that one. |
| `TXT` | Here is a note. Companies use it to check that you own the domain. |

You don't have to work out any of the values. The service you are connecting to tells you what to add, and you copy it into Cloudflare.

## Step 1: Buy the domain

1. In Cloudflare, open **Domain Registration**, then **Register Domains**, and search for the name you want.
2. Compare the renewal prices, not only the first year. In my search, `.online` cost $4.99 at first but $27.70 a year after that.
3. Buy the domain and make sure that it renews automatically. If it expires, someone else can buy it.

You don't need to pay for hosting, a website builder or a security certificate. GitHub Pages covers all of that.

## Step 2: Prove to GitHub that it's yours

This step helps to stop anyone else from using your domain for their own GitHub site.

1. Click your profile picture on GitHub, then open **Settings** > **Pages**. These are the settings for your account, not for the repository.
2. Click **Add a domain** and enter your domain. GitHub shows you a `TXT` record.
3. In Cloudflare, open your domain, go to **DNS** > **Records** and click **Add record**.
4. Choose **TXT**, then copy in the name and the content from GitHub. Save it.
5. Go back to GitHub and click **Verify**. Mine was ready within minutes.

Keep this record, even after GitHub has checked it.

## Step 3: Connect the domain to your site

Open your site's repository on GitHub and go to **Settings** > **Pages**. Under **Custom domain**, enter your domain and click **Save**.

GitHub now shows an error that says the domain is "improperly configured". That's normal, because the DNS records aren't there yet. Add these nine in Cloudflare, and replace `username` with your GitHub username:

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `username.github.io` |

The `@` stands for the domain itself. The numbers belong to GitHub and are the same for everyone, but check them against [GitHub's own guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain) in case they have changed.

> **Warning:** Set every one of these records to **DNS only**, with a grey cloud. Cloudflare starts with the orange **Proxied** setting, which hides GitHub's addresses behind its own. I missed this at first, and my domain pointed to Cloudflare instead of GitHub.

{% include image.html name="domain-dns-records" figure=true alt="Cloudflare's list of DNS records, with four A records and four AAAA records that are all set to DNS only" caption="The first eight records in Cloudflare. Every cloud is grey." %}

## Step 4: Switch on HTTPS

HTTPS is the secure connection behind the padlock in your browser. It needs a certificate, which GitHub creates for free once the DNS records are right.

1. In the repository's **Pages** settings, click **Check again**. The error should change to **DNS check successful**.
2. Wait for the certificate. GitHub says to allow up to 24 hours, but mine took less than 20 minutes.
3. Tick **Enforce HTTPS** as soon as you can. Visitors are then always sent to the secure address.

Until the certificate is ready, your browser may show a privacy warning. Wait before you share the new address.

## Step 5: Update the site itself

GitHub adds a file called `CNAME` to your repository, with your domain inside. Pull that change to your PC before you edit anything else.

On a Jekyll site, change the address in `_config.yml`:

```yaml
url: "https://example.com"
```

Then search your files for the old address. I found it in `robots.txt`, the file that tells search engines where to look, and in my README.

Old links still work. GitHub sends anyone who opens a `github.io` link to the same page on the new domain, so don't rename the repository.

## Step 6: Count your visitors

Cloudflare Web Analytics is free and doesn't use cookies. It can add itself to a site automatically, but only with the orange **Proxied** setting. With grey clouds, you have to add a small script yourself.

1. In Cloudflare, open **Web Analytics** and add your domain.
2. Click the three dots (**...**) for your site, then **Manage site**.
3. Choose **Enable with JS Snippet installation** and click **Update**.
4. Copy the script under **Install JS Snippet**.

{% include image.html name="domain-analytics-snippet" figure=true alt="Cloudflare's Real User Measurements settings with Enable with JS Snippet installation selected, and the script to copy in a box below" caption="The correct setting, with the script to copy below it." %}

Put the script in the template that all your pages share, just before `</body>`. On my site that is `_layouts/default.html`. Every page then has it, including posts you haven't written yet.

{% raw %}
```html
{% if jekyll.environment == 'production' %}
<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "your token"}'></script>
{% endif %}
```
{% endraw %}

The first and last lines are for Jekyll. They keep the script out of test copies on your own PC, so that you don't count yourself.

## Step 7: Tell Google

Google Search Console shows how your site appears in Google Search.

1. Click **Add property**, choose **Domain** and enter your domain.
2. Prove that the domain is yours. Google recognised that mine was with Cloudflare and offered to add the `TXT` record for me, so all I had to do was authorise it. If you don't get that offer, copy the record into Cloudflare yourself, with `@` as the name, then click **Verify**.
3. Open **Sitemaps** and submit the full address of your sitemap, such as `https://example.com/sitemap.xml`. A sitemap is a list of all your pages.
4. If your old address is in Search Console too, open that property and go to **Settings** > **Change of address**. This tells Google that the site has moved.
5. Paste your home page into the search bar at the top. If it isn't on Google yet, click **Request indexing**. Do the same for your best posts.

## The result

It took me one afternoon, and much of that was waiting. This blog now has its own address, a secure connection and a visitor count, and the domain is the only thing I pay for.

Google read my new sitemap on the same day and found all 26 pages. On the old address, it had never managed to read the sitemap that I submitted in June.

There are some limits to know about:

- **A new domain doesn't bring visitors by itself.** Google knowing about a page is not the same as showing it near the top.
- **The visitor count is a low estimate.** Ad blockers often stop the script. I use one for my whole home network, so my own visits from home aren't counted.
- **It counts visits, not people.** Without cookies, someone who comes back later is counted again.
- **It's one more thing to keep.** If the domain expires, links to the new address stop working.

**Next:** For another project that costs almost nothing to run, see how I [turned an old laptop into a home dashboard]({{ '/2026/12/25/laptop-home-dashboard.html' | relative_url }}).
