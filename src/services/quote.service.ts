import axios from "axios";
import type { Quote } from "../types";

const getQuote = async (): Promise<Quote> => {
  try {
    const response = await axios.get<Quote>("/api/quote");
    return response.data;
  } catch (error) {
    const message = (error as Error).message;
    console.error(message);
    throw new Error(message);
  }
};

export default getQuote;
