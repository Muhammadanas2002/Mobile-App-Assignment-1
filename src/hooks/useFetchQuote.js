import { useEffect, useState } from "react";

export default function useFetchQuote() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://zenquotes.io/api/random")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data[0].q); // correct key for ZenQuotes
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return { quote, loading };
}
