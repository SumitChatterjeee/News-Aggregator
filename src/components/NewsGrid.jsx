import NewsCard from "./NewsCard";

const NewsGrid = ({ news }) => {
  if (!news || news.length === 0) {
    return (
      <div className="text-center text-zinc-500 py-20 font-serif text-lg">
        No articles found for this criteria.
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-8 gap-y-12 bg-transparent">
        {news.map((article, index) => (
          <div key={index} className={index === 0 ? "sm:col-span-2 lg:col-span-2 xl:col-span-2" : ""}>
            <NewsCard article={article} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsGrid;