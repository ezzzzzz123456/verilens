import axios from "axios";
import * as cheerio from "cheerio";
import { cleanText } from "../utils/cleanText.js";

export const extractInput = async (content) => {
  if (content.startsWith("http")) {
    const { data } = await axios.get(content);
    const $ = cheerio.load(data);
    const text = $("p").text();
    return cleanText(text);
  }

  return cleanText(content);
};
