# Crypto Dashboard

A live cryptocurrency dashboard built with React. It shows the top 100 coins by market cap, lets you search and switch currency, and has a detail page for each coin.

**Live demo:** https://crypto-dashboarddd.netlify.app

<img width="1123" height="700" alt="Screenshot 2026-12-12 at 14 04 01" src="https://github.com/user-attachments/assets/32afb282-f3c8-43ed-8447-dd0b26695fee" />

## About this project

I'm a junior web developer, and I built this project to practice real-world React: fetching data from an API, routing, caching with React Query, and a responsive UI with Tailwind CSS. It's also a place where I experiment, break things, fix them, and learn from it. The section below about a bug I debugged is probably the most useful part of this README.

## Features

- Top 100 coins by market cap, shown 20 per page
- Search across all loaded coins
- Currency switcher (USD, EUR, GBP)
- Coin detail page with price, market cap and a short description
- Loading states, error messages with a "Try again" button, and "N/A" for missing data
- Responsive layout

## Tech stack

- React 19 + Vite
- React Router (`/page/:pageNum` and `/coin/:coinId`)
- TanStack React Query for data fetching and caching
- Tailwind CSS
- [CoinGecko API](https://docs.coingecko.com/) for the data
- Deployed on Netlify

## A bug I tracked down and what I learned

**The problem:** Browsing the coin list worked for the first few pages, then it failed around page 6 or 7. My first workaround was to hardcode the last page as 7 so the app wouldn't crash. That hid the problem instead of solving it, and I knew it, so I left a "need to come back here" comment.

**How I investigated:**
- I opened the browser's developer console and found a CORS error on the request to the CoinGecko API.
- I learned that this error can be misleading. When an API refuses a request (for example, because it's limiting how many calls it gets), the browser may not show the real error. It shows a CORS error instead.
- I used an AI assistant (Claude) as a debugging partner. It helped me read the errors, review my code and compare options. I gathered the evidence from my own app (screenshots and console logs), and I made the decisions.
- I suspect the cause was rate limiting on the free API, but I couldn't confirm this on CoinGecko's side. So I designed the fix to work whatever the exact reason was.

**The decision:** My app made one API call per page, so browsing pages meant many calls. Instead, I now make **one request for the top 100 coins** and split them into pages of 20 in the browser.

The trade-off is that you can only browse the top 100 coins. In return:
- Clicking through pages makes no new API calls
- The app is more reliable
- Search now covers all 100 coins instead of only the 20 on screen

I chose reliability over showing more coins.

**Other improvements I made along the way:**
- Missing (`null`) values from the API no longer crash the page
- Errors show a clear message and keep the page buttons usable
- The API key header is only sent when a key is set
- Unknown URLs redirect to page 1, and a Netlify `_redirects` file makes page refreshes work on any route
- Replaced `dangerouslySetInnerHTML` with plain text for coin descriptions

**What I took from it:**
- Hiding an error with a hardcoded limit is not a fix. Finding the cause is.
- The browser console and network tab should be the first place to look.
- AI helps me move faster, but I still have to understand the problem, test it, and make the call myself.

## Run it locally

```bash
git clone https://github.com/gdenisaaa/crypto-marketplace.git
cd crypto-marketplace
npm install
npm run dev
```

The app works without an API key. If you want to use a free CoinGecko demo key, create a `.env` file in the project root:

```
VITE_COINGECKO_API_KEY=your_key_here
```

Note: Anything starting with `VITE_` is visible in the browser. That's fine for a free demo key, but in a real production app I would call the API through a small backend instead.
