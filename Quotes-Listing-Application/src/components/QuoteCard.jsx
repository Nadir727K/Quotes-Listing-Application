const QuoteCard = ({ quote }) => {
  if (!quote) return null;

  const content = quote?.content || "No quote available";
  const author = quote?.author || "Unknown";

  return (
    <div className="card">
      <p className="quote">“{content}”</p>
      <p className="author">— {author}</p>
    </div>
  );
};

export default QuoteCard;