import { useState } from "react";
import { Link } from "wouter";
import { BottomNav } from "@/components/BottomNav";
import { X, ExternalLink, BookOpen, Brain, Clock, Lightbulb, Heart, Shield, Target, Sparkles, TrendingUp, Wallet } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

import imgAdhdTax from "@assets/Gemini_Generated_Image_ybti7cybti7cybti_(1)_1770431407874.png";
import imgBudgeting from "@assets/Gemini_Generated_Image_3x4sd13x4sd13x4s_1770431407872.png";
import img24Hour from "@assets/Gemini_Generated_Image_ybti7cybti7cybti_1770431416008.png";
import imgAutomate from "@/assets/images/article-automate.png";
import imgBuffer from "@/assets/images/article-buffer.png";
import imgDopamine from "@/assets/images/article-dopamine.png";
import imgWins from "@/assets/images/article-wins.png";
import imgShame from "@/assets/images/article-shame.png";
import imgRelationships from "@/assets/images/article-relationships.png";

interface ArticleLink {
  label: string;
  url: string;
}

interface ArticleData {
  id: number;
  title: string;
  subtitle: string;
  bgColor: string;
  icon: React.ReactNode;
  iconBg: string;
  image: string;
  readTime: string;
  sections: {
    heading?: string;
    body: string;
  }[];
  links: ArticleLink[];
  references: string[];
}

const articles: ArticleData[] = [
  {
    id: 1,
    title: "What is the ADHD Tax?",
    subtitle: "The hidden cost of living with ADHD",
    bgColor: "bg-gradient-to-br from-pink-300 to-rose-400",
    icon: <Wallet size={28} color="white" />,
    iconBg: "bg-rose-500/40",
    image: imgAdhdTax,
    readTime: "4 min read",
    sections: [
      {
        body: "The \"ADHD Tax\" refers to the extra money people with ADHD spend due to executive function challenges. It's not about being irresponsible \u2014 it's about how your brain works differently."
      },
      {
        heading: "Common Examples",
        body: "Late fees from forgotten bills. Duplicate purchases because you forgot you already bought something. Impulse buys during dopamine-seeking moments. Unused subscriptions you forgot to cancel. Expedited shipping because you waited until the last minute."
      },
      {
        heading: "The Real Numbers",
        body: "Studies suggest adults with ADHD may spend an extra $1,200\u2013$4,800 per year on these hidden costs. That's money that could go toward savings, experiences, or reducing financial stress."
      },
      {
        heading: "How Buffr Helps",
        body: "By tracking your bills with gentle reminders and showing you exactly what's coming up, Buffr helps reduce the \"tax\" on forgotten payments. The Buffer feature also gives you a financial safety net for those impulse moments."
      },
      {
        heading: "You're Not Alone",
        body: "Remember: the ADHD tax isn't a character flaw. It's a well-documented pattern that affects millions of people. Recognizing it is the first step to reducing it. Be gentle with yourself \u2014 awareness is already progress."
      }
    ],
    links: [
      { label: "CHADD \u2013 Understanding ADHD", url: "https://chadd.org/about-adhd/overview/" },
      { label: "ADDitude \u2013 ADHD Tax Explained", url: "https://www.additudemag.com/adhd-tax-financial-impact/" },
      { label: "How to Budget with ADHD", url: "https://www.additudemag.com/adhd-money-management/" },
    ],
    references: [
      "Barkley, R.A. (2015). Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment.",
      "CHADD (2023). Financial Challenges and ADHD in Adults.",
      "Hartmann, T. (2019). ADHD 2.0: New Science and Essential Strategies."
    ]
  },
  {
    id: 2,
    title: "Why Budgeting Feels Hard",
    subtitle: "It's not a character flaw; it's brain chemistry",
    bgColor: "bg-gradient-to-br from-teal-300 to-cyan-400",
    icon: <Brain size={28} color="white" />,
    iconBg: "bg-teal-500/40",
    image: imgBudgeting,
    readTime: "5 min read",
    sections: [
      {
        body: "If budgeting feels like trying to solve a puzzle with missing pieces, you're not broken. ADHD affects the prefrontal cortex \u2014 the brain's planning center \u2014 making traditional budgeting methods feel overwhelming."
      },
      {
        heading: "The Brain Science",
        body: "ADHD brains produce less dopamine, the neurotransmitter responsible for motivation and reward. Budgeting doesn't give an immediate dopamine hit, so your brain constantly pulls you toward more stimulating activities."
      },
      {
        heading: "Working Memory Challenges",
        body: "Working memory is like your brain's sticky notes. With ADHD, those notes fall off easily. You might set a budget on Monday and completely forget the rules by Wednesday. This isn't laziness \u2014 it's a neurological difference."
      },
      {
        heading: "Time Blindness & Money",
        body: "\"Time blindness\" makes future bills feel abstract and unreal. A bill due in 2 weeks might as well be 2 years away to an ADHD brain. This is why bills seem to \"sneak up\" even when you knew about them."
      },
      {
        heading: "ADHD-Friendly Approaches",
        body: "Instead of detailed spreadsheets, try the \"Safe-to-Spend\" method. It's one simple number that tells you what you can spend right now. Automate what you can, use visual reminders, and break big financial goals into tiny wins."
      },
      {
        heading: "Small Steps Matter",
        body: "You don't need to be perfect. Opening this app today was a win. Checking your balance is a win. Every small step builds momentum. Celebrate the micro-wins \u2014 they add up to big change."
      }
    ],
    links: [
      { label: "ADDitude \u2013 ADHD & Executive Function", url: "https://www.additudemag.com/what-is-executive-function-disorder/" },
      { label: "Dr. Hallowell \u2013 ADHD & Finances", url: "https://www.drhallowell.com/adhd-and-money/" },
      { label: "NIMH \u2013 ADHD Overview", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd" },
    ],
    references: [
      "Brown, T.E. (2013). A New Understanding of ADHD in Children and Adults: Executive Function Impairments.",
      "Hallowell, E. & Ratey, J. (2021). ADHD 2.0.",
      "Barkley, R.A. (2012). Executive Functions: What They Are, How They Work."
    ]
  },
  {
    id: 3,
    title: "The 24-Hour Rule",
    subtitle: "Combat impulse spending with one simple trick",
    bgColor: "bg-gradient-to-br from-purple-300 to-violet-400",
    icon: <Clock size={28} color="white" />,
    iconBg: "bg-violet-500/40",
    image: img24Hour,
    readTime: "3 min read",
    sections: [
      {
        body: "The 24-Hour Rule is beautifully simple: before making any non-essential purchase, wait 24 hours. This gives your \"cool-down\" brain a chance to weigh in alongside the excitement."
      },
      {
        heading: "Why It Works",
        body: "ADHD brains are wired for NOW. When you see something you want, your brain floods with dopamine and says \"BUY IT!\" The 24-hour pause lets that initial rush settle so you can make a clearer decision."
      },
      {
        heading: "How to Practice It",
        body: "When you feel the urge to buy: 1) Add it to a wishlist instead of your cart. 2) Set a reminder for tomorrow. 3) After 24 hours, ask yourself: do I still want this? Can I afford it? Will it bring lasting joy? You'll be surprised how often the urge passes."
      },
      {
        heading: "The 70% Effect",
        body: "Research shows that about 70% of impulse purchases feel regrettable within a week. By waiting just one day, you can avoid most of that buyer's remorse and save hundreds per month."
      },
      {
        heading: "Be Kind to Yourself",
        body: "If you slip and impulse-buy something, don't beat yourself up. Notice it, learn from it, and try again next time. Progress isn't linear \u2014 it's a squiggly line that trends upward."
      }
    ],
    links: [
      { label: "NerdWallet \u2013 Impulse Spending Tips", url: "https://www.nerdwallet.com/article/finance/impulse-buying" },
      { label: "YNAB \u2013 The Wish Farm Method", url: "https://www.ynab.com/blog/wish-farm" },
      { label: "ADDitude \u2013 Stop Impulse Spending", url: "https://www.additudemag.com/impulse-spending-adhd/" },
    ],
    references: [
      "Vohs, K.D. & Faber, R.J. (2007). Spent Resources: Self-Regulatory Resource Availability Affects Impulse Buying.",
      "Rook, D.W. (1987). The Buying Impulse. Journal of Consumer Research.",
    ]
  },
  {
    id: 4,
    title: "Automating Your Finances",
    subtitle: "Set it and forget it \u2014 your future self will thank you",
    bgColor: "bg-gradient-to-br from-amber-300 to-orange-400",
    icon: <Sparkles size={28} color="white" />,
    iconBg: "bg-orange-500/40",
    image: imgAutomate,
    readTime: "4 min read",
    sections: [
      {
        body: "Automation is an ADHD superpower when it comes to money. If your brain struggles to remember tasks, let technology handle the repetitive stuff."
      },
      {
        heading: "Auto-Pay Your Bills",
        body: "Set up automatic payments for every recurring bill. Late fees are one of the biggest components of the ADHD tax. Auto-pay eliminates them entirely. Start with your most important bills: rent, utilities, insurance."
      },
      {
        heading: "The \"Pay Yourself First\" Trick",
        body: "Set up an automatic transfer to savings on payday \u2014 even if it's just $10. You can't forget to save if it happens automatically. The amount doesn't matter as much as the habit."
      },
      {
        heading: "Subscription Audit",
        body: "ADHD brains are great at signing up for subscriptions and terrible at canceling them. Set a quarterly calendar reminder to review all subscriptions. You might be surprised what you're paying for but never using."
      },
      {
        heading: "Your Automation Checklist",
        body: "Start here: 1) Set up auto-pay for rent/mortgage. 2) Auto-pay utilities and insurance. 3) Auto-transfer even a small amount to savings. 4) Set calendar reminders for subscription reviews. 5) Use Buffr to track what's automated and what still needs attention."
      }
    ],
    links: [
      { label: "Ramit Sethi \u2013 Automate Your Finances", url: "https://www.iwillteachyoutoberich.com/automate-your-finances/" },
      { label: "Mint \u2013 Bill Payment Tips", url: "https://mint.intuit.com/blog/budgeting/how-to-automate-your-finances/" },
      { label: "ADDitude \u2013 Organizing Finances with ADHD", url: "https://www.additudemag.com/organize-finances-adhd/" },
    ],
    references: [
      "Sethi, R. (2019). I Will Teach You To Be Rich, Second Edition.",
      "Thaler, R. & Sunstein, C. (2009). Nudge: Improving Decisions About Health, Wealth, and Happiness."
    ]
  },
  {
    id: 5,
    title: "Building a Buffer Zone",
    subtitle: "Why having a financial cushion changes everything",
    bgColor: "bg-gradient-to-br from-emerald-300 to-green-400",
    icon: <Shield size={28} color="white" />,
    iconBg: "bg-green-500/40",
    image: imgBuffer,
    readTime: "4 min read",
    sections: [
      {
        body: "A \"buffer\" is extra money you set aside as a safety net. It's not an emergency fund (though that's great too) \u2014 it's breathing room between your income and your bills."
      },
      {
        heading: "Why Buffers Matter for ADHD",
        body: "ADHD brains deal with unpredictability poorly. Financial surprises trigger anxiety, which makes executive function even harder. A buffer reduces surprises and gives your brain permission to relax a little."
      },
      {
        heading: "Start Tiny",
        body: "You don't need $1,000 overnight. Start with $50. Then $100. Every dollar in your buffer is one less thing to worry about. The Buffr app makes this easy with its adjustable Buffer slider."
      },
      {
        heading: "The Emotional Benefit",
        body: "Having even a small buffer changes how you feel about money. Instead of constant scarcity thinking (\"Will I make it?\"), you shift to possibility thinking (\"I have options\"). That mental shift is huge for ADHD brains."
      },
      {
        heading: "Buffer vs. Emergency Fund",
        body: "A buffer is for everyday smoothing \u2014 covering irregular expenses and timing gaps. An emergency fund is for bigger surprises like car repairs. Start with the buffer, then build toward an emergency fund. One step at a time."
      }
    ],
    links: [
      { label: "YNAB \u2013 Buffer Your Checking Account", url: "https://www.ynab.com/blog/checking-account-buffer" },
      { label: "NerdWallet \u2013 Emergency Fund Basics", url: "https://www.nerdwallet.com/article/banking/emergency-fund-calculator" },
      { label: "ADDitude \u2013 Financial Planning with ADHD", url: "https://www.additudemag.com/money-management-adults-adhd/" },
    ],
    references: [
      "Klontz, B. & Klontz, T. (2009). Mind Over Money.",
      "YNAB (2023). The Four Rules of YNAB."
    ]
  },
  {
    id: 6,
    title: "Dopamine & Spending",
    subtitle: "Understanding the science behind \"I deserve this\"",
    bgColor: "bg-gradient-to-br from-sky-300 to-blue-400",
    icon: <Lightbulb size={28} color="white" />,
    iconBg: "bg-blue-500/40",
    image: imgDopamine,
    readTime: "5 min read",
    sections: [
      {
        body: "Ever bought something just because it felt good in the moment? That's dopamine talking. Understanding this chemical can help you work with your brain instead of against it."
      },
      {
        heading: "The Dopamine Loop",
        body: "Shopping triggers a dopamine release \u2014 the same chemical involved in ADHD. Your brain craves stimulation, and buying something new is one of the fastest ways to get it. The problem? The dopamine fades quickly, leading to more spending."
      },
      {
        heading: "\"Retail Therapy\" Is Real",
        body: "Research confirms that shopping temporarily improves mood. But for ADHD brains that are already dopamine-seeking, this can become a cycle. The key isn't to eliminate the urge \u2014 it's to find healthier dopamine sources."
      },
      {
        heading: "Free Dopamine Alternatives",
        body: "Try these instead of spending: A brisk walk or exercise. Organizing one small space. Learning something new (like reading this article). Calling a friend. Completing a small task on your to-do list. These all produce dopamine without the financial hangover."
      },
      {
        heading: "The \"Dopamine Menu\"",
        body: "Create a personal list of activities that give you a dopamine boost without costing money. Keep it on your phone. When you feel the urge to spend, check your menu first. Your brain just wants stimulation \u2014 it doesn't specifically need to buy something."
      }
    ],
    links: [
      { label: "Harvard Health \u2013 Dopamine & ADHD", url: "https://www.health.harvard.edu/blog/dopamine-the-pathway-to-pleasure-2018021813232" },
      { label: "ADDitude \u2013 Dopamine & ADHD Brain", url: "https://www.additudemag.com/slideshows/adhd-dopamine/" },
      { label: "Psychology Today \u2013 Shopping & the Brain", url: "https://www.psychologytoday.com/us/blog/brain-wise/201510/the-psychology-behind-spending" },
    ],
    references: [
      "Volkow, N.D. et al. (2009). Evaluating Dopamine Reward Pathway in ADHD.",
      "Rick, S. et al. (2014). The Role of Emotion in Spending Behavior.",
    ]
  },
  {
    id: 7,
    title: "Celebrating Money Wins",
    subtitle: "Why tracking progress matters more than perfection",
    bgColor: "bg-gradient-to-br from-fuchsia-300 to-pink-400",
    icon: <TrendingUp size={28} color="white" />,
    iconBg: "bg-pink-500/40",
    image: imgWins,
    readTime: "3 min read",
    sections: [
      {
        body: "With ADHD, we're often focused on what went wrong. But celebrating small financial wins is scientifically proven to build better habits. Let's flip the script."
      },
      {
        heading: "The Power of Micro-Wins",
        body: "Paid a bill on time? That's a win. Checked your balance today? Win. Resisted an impulse purchase? Huge win. These tiny victories create positive associations with money management."
      },
      {
        heading: "Why Celebration Works",
        body: "Celebration triggers dopamine \u2014 the very chemical ADHD brains need more of. When you celebrate a financial win, your brain creates a positive feedback loop: good behavior leads to good feelings leads to repeating good behavior."
      },
      {
        heading: "Your Victory Vault",
        body: "Buffr's Victory Vault feature is designed to track your wins. Every bill you mark as paid, every day you check in \u2014 they all count. Look back at your victories when you need motivation."
      },
      {
        heading: "Reframe \"Failure\"",
        body: "Missed a bill? Overspent this week? That's not failure \u2014 it's data. Every slip teaches you something about your patterns. The fact that you noticed means your awareness is growing. That itself is worth celebrating."
      }
    ],
    links: [
      { label: "James Clear \u2013 Habit Stacking", url: "https://jamesclear.com/habit-stacking" },
      { label: "BJ Fogg \u2013 Tiny Habits", url: "https://tinyhabits.com/" },
      { label: "ADDitude \u2013 Building Habits with ADHD", url: "https://www.additudemag.com/good-habits-for-adults-with-adhd/" },
    ],
    references: [
      "Clear, J. (2018). Atomic Habits.",
      "Fogg, B.J. (2020). Tiny Habits: The Small Changes That Change Everything.",
    ]
  },
  {
    id: 8,
    title: "ADHD & Financial Shame",
    subtitle: "Breaking free from the guilt cycle",
    bgColor: "bg-gradient-to-br from-indigo-300 to-blue-400",
    icon: <Heart size={28} color="white" />,
    iconBg: "bg-indigo-500/40",
    image: imgShame,
    readTime: "5 min read",
    sections: [
      {
        body: "Financial shame is incredibly common among adults with ADHD. If you've ever felt \"I should have this figured out by now,\" you're not alone. Let's talk about it."
      },
      {
        heading: "Where the Shame Comes From",
        body: "Years of being told to \"just try harder\" or \"be more responsible\" creates deep shame around money. But ADHD is a neurological condition \u2014 not a choice. The strategies that work for neurotypical brains simply don't translate."
      },
      {
        heading: "Shame Makes It Worse",
        body: "Here's the cruel irony: financial shame activates your brain's threat response, which shuts down the very executive functions you need to manage money. Shame literally makes ADHD worse. Breaking the shame cycle is a practical step, not just an emotional one."
      },
      {
        heading: "Self-Compassion as a Tool",
        body: "Self-compassion isn't soft \u2014 it's strategic. Research shows that people who treat themselves with kindness after a setback are MORE likely to try again, not less. Talk to yourself like you'd talk to a friend who has ADHD."
      },
      {
        heading: "Moving Forward",
        body: "Start where you are. Not where you think you should be. Every expert was once a beginner. Using an app like Buffr is already an act of self-care. You showed up today, and that matters more than any number in your bank account."
      }
    ],
    links: [
      { label: "Dr. Neff \u2013 Self-Compassion Research", url: "https://self-compassion.org/" },
      { label: "CHADD \u2013 Emotional Aspects of ADHD", url: "https://chadd.org/adhd-weekly/the-emotional-side-of-adhd/" },
      { label: "ADDitude \u2013 ADHD & Shame", url: "https://www.additudemag.com/rejection-sensitive-dysphoria-and-adhd/" },
    ],
    references: [
      "Neff, K. (2011). Self-Compassion: The Proven Power of Being Kind to Yourself.",
      "Dodson, W. (2020). Rejection Sensitivity in ADHD. ADDitude Magazine.",
    ]
  },
  {
    id: 9,
    title: "Money & Relationships",
    subtitle: "Navigating finances with a partner when you have ADHD",
    bgColor: "bg-gradient-to-br from-rose-300 to-red-400",
    icon: <Target size={28} color="white" />,
    iconBg: "bg-red-500/40",
    image: imgRelationships,
    readTime: "4 min read",
    sections: [
      {
        body: "Money is the #1 source of conflict in relationships. Add ADHD into the mix, and things can get complicated. But with the right approach, you and your partner can thrive financially."
      },
      {
        heading: "Common Friction Points",
        body: "Your partner might not understand why you forgot to pay a bill you discussed yesterday. Or why you bought something \"we agreed we wouldn't.\" These aren't intentional \u2014 they're ADHD symptoms that affect financial behavior."
      },
      {
        heading: "Have the ADHD Conversation",
        body: "Help your partner understand that ADHD affects executive function, not intention. Share articles (like this one!) that explain how ADHD impacts finances. When both partners understand the \"why,\" there's less blame and more teamwork."
      },
      {
        heading: "Play to Your Strengths",
        body: "Maybe your partner handles bill scheduling while you track the big-picture budget. ADHD brains are often great at creative problem-solving and seeing patterns. Find the financial tasks that work WITH your brain, not against it."
      },
      {
        heading: "Tools for Couples",
        body: "Use shared apps (like Buffr!) to keep both partners in the loop. Set up weekly 10-minute money check-ins \u2014 short enough to not feel overwhelming, but regular enough to stay aligned. Celebrate wins together."
      }
    ],
    links: [
      { label: "Gottman Institute \u2013 Money & Relationships", url: "https://www.gottman.com/blog/relationship-and-money/" },
      { label: "ADDitude \u2013 ADHD & Relationships", url: "https://www.additudemag.com/category/managing-adhd/relationships/" },
      { label: "CHADD \u2013 Relationships & ADHD", url: "https://chadd.org/adhd-weekly/relationship-tips-for-adults-with-adhd/" },
    ],
    references: [
      "Orlov, M. (2010). The ADHD Effect on Marriage.",
      "Pera, G. (2008). Is It You, Me, or Adult A.D.D.?",
    ]
  },
];

function ArticlePopup({ article, open, onClose }: { article: ArticleData; open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-[390px] p-0 rounded-2xl max-h-[85vh] overflow-hidden border-0 gap-0">
        <div className="flex flex-col max-h-[85vh]">
          <div className="relative flex-shrink-0">
            <div className={`${article.bgColor} relative`}>
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-52 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center z-10"
                data-testid={`button-close-article-${article.id}`}
              >
                <X size={18} color="white" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 z-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg ${article.iconBg} flex items-center justify-center`}>
                    {article.icon}
                  </div>
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <BookOpen size={10} color="white" />
                    <span className="text-[10px] text-white font-medium">{article.readTime}</span>
                  </div>
                </div>
                <h2 className="text-white text-xl font-bold leading-tight drop-shadow-md">{article.title}</h2>
                <p className="text-white/90 text-sm mt-1 drop-shadow-sm">{article.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 bg-white">
            {article.sections.map((section, i) => (
              <div key={i}>
                {section.heading && (
                  <h3 className="font-semibold text-neutral-900 text-base mb-2">{section.heading}</h3>
                )}
                <p className="text-sm text-neutral-600 leading-relaxed">{section.body}</p>
              </div>
            ))}

            <div className="border-t border-gray-100 pt-5 mt-6">
              <h3 className="font-semibold text-[#6B46C1] text-sm mb-3 flex items-center gap-2">
                <ExternalLink size={14} />
                Helpful Resources
              </h3>
              <div className="space-y-2">
                {article.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#6B46C1] hover:underline py-1"
                    data-testid={`link-article-${article.id}-resource-${i}`}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6B46C1] flex-shrink-0" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <h3 className="font-semibold text-neutral-500 text-xs uppercase tracking-wide mb-3">
                References
              </h3>
              <div className="space-y-2">
                {article.references.map((ref, i) => (
                  <p key={i} className="text-xs text-neutral-400 leading-relaxed italic">
                    {ref}
                  </p>
                ))}
              </div>
            </div>

            <div className="pb-4" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function LearnTab() {
  const [selectedArticle, setSelectedArticle] = useState<ArticleData | null>(null);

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

      <main className="flex-1 px-6 space-y-5 pt-4 overflow-y-auto">
        {articles.map((article) => (
          <button
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="w-full text-left rounded-2xl overflow-hidden border border-gray-100 shadow-md transition-transform active:scale-[0.98]"
            data-testid={`card-article-${article.id}`}
          >
            <div className="h-40 relative overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${article.bgColor} opacity-20`} />
              <div className="absolute bottom-2 right-3 flex items-center gap-1 bg-black/25 backdrop-blur-sm rounded-full px-2 py-0.5">
                <BookOpen size={10} color="rgba(255,255,255,0.9)" />
                <span className="text-[10px] text-white font-medium">{article.readTime}</span>
              </div>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-neutral-950 text-base">{article.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{article.subtitle}</p>
            </div>
          </button>
        ))}
      </main>

      {selectedArticle && (
        <ArticlePopup
          article={selectedArticle}
          open={!!selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}

      <BottomNav />
    </div>
  );
}
