import { Link } from "wouter";
import { BottomNav } from "@/components/BottomNav";

const articles = [
  {
    id: 1,
    title: "What is the ADHD Tax?",
    description: "The hidden cost of living with ADHD (add links)",
    bgColor: "bg-gradient-to-br from-pink-300 to-rose-400",
  },
  {
    id: 2,
    title: "Why Budgeting Feels Hard",
    description: "It's not a character flaw; it's brain chemistry. (add links)",
    bgColor: "bg-gradient-to-br from-teal-300 to-cyan-400",
  },
  {
    id: 3,
    title: "The 24-Hour Rule",
    description: "Combat impulsivity by giving your 'cool-down' brain a chance to speak. (add links)",
    bgColor: "bg-gradient-to-br from-purple-300 to-violet-400",
  },
];

export function LearnTab() {
  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-neutral-950" data-testid="text-learn-title">
          Buffr
        </h1>
        <div className="flex gap-6 mt-3">
          <Link href="/daily">
            <button
              className="text-sm font-medium text-gray-400 pb-1"
              data-testid="tab-daily"
            >
              Daily
            </button>
          </Link>
          <button
            className="text-sm font-semibold text-[#6B46C1] border-b-2 border-[#6B46C1] pb-1"
            data-testid="tab-learn"
          >
            Learn
          </button>
        </div>
      </header>

      <main className="flex-1 px-6 space-y-5 pt-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="rounded-2xl overflow-hidden border border-gray-100 shadow-md"
            data-testid={`card-article-${article.id}`}
          >
            <div className={`h-40 ${article.bgColor} flex items-center justify-center`}>
              <div className="w-20 h-14 bg-white/30 rounded-xl" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-neutral-950 text-base">{article.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{article.description}</p>
            </div>
          </div>
        ))}
      </main>

      <BottomNav />
    </div>
  );
}
