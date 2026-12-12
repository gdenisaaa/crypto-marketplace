import { useQuery, keepPreviousData } from "@tanstack/react-query";

// Only send the API key header if a key is configured.
// Sending the literal text "undefined" as a key makes CoinGecko reject the request.
export const coingeckoHeaders = () => {
  const key = import.meta.env.VITE_COINGECKO_API_KEY;
  return key ? { "x-cg-demo-api-key": key } : {};
};

const useCoins = (currency, page) => {
  return useQuery({
    queryKey: ["coins", currency, page],
    queryFn: async () => {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=20&page=${page}`,
        { headers: coingeckoHeaders() }
      );

      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Too many requests. Please wait a moment and try again."
            : "Failed to fetch coins"
        );
      }
      return res.json();
    },
    // keep showing the previous page while the next one loads (no flicker)
    placeholderData: keepPreviousData,
  });
};

export default useCoins;
