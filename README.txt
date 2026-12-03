WEBSITE PACKAGE - HOW TO USE
============================
1. Open config.js (the ONLY file you need to edit for site-wide details):
   company name, logo, phone, WhatsApp, email, address, hours, social links,
   affiliate link and Web3Forms access key. Changes apply to every page
   (header, fixed footer bar, footer, contact page, forms, schema).
2. Web3Forms: get a free access key at https://web3forms.com and paste it
   into web3formsKey in config.js.
3. Domain + brand in SEO text (canonical tags, sitemap.xml, robots.txt,
   llms.txt, <title>): run once from this folder
       python3 tools/set-domain.py https://www.yourdomain.com "Your Company"
   then set STATIC_BRAND in assets/js/main.js to the same company name.
4. Upload the whole folder to any static host (cPanel, Netlify, Vercel, etc.).

Pages: home, flights (business/first/premium economy), best deals + 6 region
pages, airlines + 6 airline pages, how it works, FAQ, about, contact, blog +
4 articles, privacy, terms, disclaimer, cookie, refund, HTML sitemap,
thank-you, 404, plus sitemap.xml, robots.txt, llms.txt.
Fares/prices on the site are sample content - replace with your real offers.
