import axios from "axios";

const TRUSTED_RSS_SOURCES = [
  // 🌍 International
  "https://feeds.reuters.com/reuters/topNews",
  "https://feeds.bbci.co.uk/news/rss.xml",
  "https://news.un.org/feed/subscribe/en/news/all/rss.xml",
  "https://www.who.int/feeds/entity/mediacentre/news/en/rss.xml",

  // 🇮🇳 India
  "https://pib.gov.in/RssMain.aspx?ModId=1&Lang=1",
  "https://www.thehindu.com/news/national/feeder/default.rss",
  "https://feeds.ndtv.com/ndtvnews-top-stories"
];

export const scrapeSources = async () => {
  const results = [];

  for (const url of TRUSTED_RSS_SOURCES) {
    try {
      const { data } = await axios.get(url, {
        headers: {
          "User-Agent": "Mozilla/5.0"
        },
        timeout: 5000
      });

      // keep content light for LLM
      results.push(data.slice(0, 3000));
    } catch (err) {
      console.log(`Source skipped (protected/unavailable): ${url}`);
    }
  }

  return results;
};
