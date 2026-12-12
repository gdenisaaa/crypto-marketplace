import { useQuery, keepPreviousData } from "@tanstack/react-query";

// Only send the API key header if a key is configured.
// Sending the literal text "undefined" as a key makes CoinGecko reject the request.
export const coingeckoHeaders = () => {
  const key = import.meta.env.VITE_COINGECKO_API_KEY;
  return key ? { "x-cg-demo-api-key": key } : {};
};

// ONE request for the top 100 coins. The list is split into pages of 20
// in the browser (see CoinsList.jsx), so clicking Next/Previous makes
// no extra API calls and can't hit CoinGecko's limits.
const useCoins = (currency) => {
  return useQuery({
    queryKey: ["coins", currency],
    queryFn: async () => {
      let res;
      try {
        res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1`,
          { headers: coingeckoHeaders() }
        );
      } catch {
        // the browser gives no details when the API blocks the request (CORS / rate limit)
        throw new Error(
          "Couldn't reach the price service (it may be limiting requests). Please wait a minute and try again."
        );
      }

      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Too many requests. Please wait a moment and try again."
            : "Failed to fetch coins"
        );
      }
      return res.json();
    },
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000, // reuse the data for 5 minutes
    refetchOnWindowFocus: false, // don't call the API every time you return to the tab
    retry: 1,
  });
};

export default useCoins;
