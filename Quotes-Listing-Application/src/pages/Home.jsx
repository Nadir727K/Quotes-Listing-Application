import { useEffect, useState } from "react";
import { fetchQuotes } from "../services/api";
import QuoteCard from "../components/QuoteCard";

const Home = () => {
  const [quotes, setQuotes] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadQuotes = async (signal) => {
    try {
      setLoading(true);
      const data = await fetchQuotes(signal);
      setQuotes(data);
      setIndex(0);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadQuotes(controller.signal);
    return () => controller.abort();
  }, []);

  const nextQuote = () => {
    if (index < quotes.length - 1) {
      setIndex(index + 1);
    } else {
      loadQuotes();
    }
  };

  if (loading) return <p className="status">Loading quotes...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="container">
      <QuoteCard quote={quotes[index]} />

      <button className="btn" onClick={nextQuote}>
        Next Quote ✨
      </button>
    </div>
  );
};

export default Home;