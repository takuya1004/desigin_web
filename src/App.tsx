import {
  ArrowRight,
  Check,
  CircleDollarSign,
  Clock3,
  ImagePlus,
  MessageCircle,
  PenTool,
  Rocket,
  Share2,
  Sparkles,
  TrendingUp,
  UsersRound,
  Wand2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import heroImage from "./assets/hero-ai-design-studio.png";
import adBannerImage from "./assets/sample-ad-banner.png";
import flyerImage from "./assets/sample-flyer.png";
import socialPostImage from "./assets/sample-social-post.png";
import galleryBrand from "./assets/gallery/brand.png";
import galleryFinance from "./assets/gallery/finance.png";
import galleryFitness from "./assets/gallery/fitness.png";
import galleryLipgloss from "./assets/gallery/lipgloss.png";
import galleryRealestate from "./assets/gallery/realestate.png";
import galleryRecruit from "./assets/gallery/recruit.png";
import galleryRestaurant from "./assets/gallery/restaurant.png";
import gallerySale from "./assets/gallery/sale.png";
import gallerySeminar from "./assets/gallery/seminar.png";
import gallerySkincare from "./assets/gallery/skincare.png";

const lineUrl = "https://line.me/R/ti/p/@your-line-id";

type NavItem = {
  label: string;
  href: string;
};

type Problem = {
  icon: LucideIcon;
  title: string;
};

type Strength = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
};

type ProcessItem = {
  number: string;
  title: string;
  image: string;
  stat?: string;
};

type FlowStep = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

type Work = {
  number: string;
  category: string;
  filterCategory: string;
  title: string;
  image: string;
  description: string;
  label: string;
};

type Plan = {
  name: string;
  subtitle: string;
  price: string;
  features: string[];
  recommended?: boolean;
};

const navItems: NavItem[] = [
  { label: "サービス", href: "#service" },
  { label: "制作実績", href: "#works" },
  { label: "制作の流れ", href: "#flow" },
  { label: "料金プラン", href: "#pricing" },
  { label: "会社概要", href: "#contact" },
];

const problems: Problem[] = [
  { icon: CircleDollarSign, title: "制作会社の見積が高い" },
  { icon: Clock3, title: "修正や納品に時間がかかる" },
  { icon: UsersRound, title: "イメージ共有がうまくいかない" },
  { icon: Share2, title: "スピード優先だと品質が落ちる" },
];

const strengths: Strength[] = [
  {
    icon: Rocket,
    title: "スピード",
    subtitle: "初稿を最短数日でご提案",
    description: "生成AIでアイデアとデザイン案を素早く構築し、目的に合う候補を短期間で比較できます。",
  },
  {
    icon: PenTool,
    title: "クオリティ",
    subtitle: "最終調整はプロのデザイナー",
    description: "AI案をそのまま出さず、余白、導線、ブランドらしさまで人の目で磨き込みます。",
  },
  {
    icon: TrendingUp,
    title: "成果重視",
    subtitle: "CV・導線まで設計",
    description: "見た目だけでなく、問い合わせや購入につながる構成・訴求・コピーまで設計します。",
  },
];

const processItems: ProcessItem[] = [
  {
    number: "01",
    title: "AIでアイデア・デザイン案を生成",
    image: socialPostImage,
  },
  {
    number: "02",
    title: "ワイヤーフレーム・構成を設計",
    image: flyerImage,
  },
  {
    number: "03",
    title: "デザイナーによるブラッシュアップ",
    image: adBannerImage,
  },
  {
    number: "04",
    title: "公開・運用サポートで成果へ",
    image: heroImage,
    stat: "CVR 3.2倍 / CPA 40%削減",
  },
];

const flowSteps: FlowStep[] = [
  {
    number: "01",
    icon: MessageCircle,
    title: "ヒアリング",
    description: "目的やターゲット、ご要望を丁寧にヒアリングします。",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AIで複数案生成",
    description: "複数のデザイン案や構成案を素早くご提案します。",
  },
  {
    number: "03",
    icon: PenTool,
    title: "デザイナー調整",
    description: "細部を調整し、ブランドに最適化します。",
  },
  {
    number: "04",
    icon: Check,
    title: "納品",
    description: "納品後も運用・改善までサポートします。",
  },
];

const works: Work[] = [
  {
    number: "01",
    category: "LP・Webサイト",
    filterCategory: "LP・Webサイト",
    title: "美容室の新サービスLP",
    image: galleryBrand,
    description: "新サービスの認知拡大と予約数増加を目的としたLPを制作。",
    label: "SALON",
  },
  {
    number: "02",
    category: "採用サイト",
    filterCategory: "LP・Webサイト",
    title: "IT企業の採用サイト",
    image: galleryRecruit,
    description: "企業の魅力や文化を伝え、応募数増加を実現する採用サイトを制作。",
    label: "RECRUIT",
  },
  {
    number: "03",
    category: "バナー・広告",
    filterCategory: "バナー・広告",
    title: "スキンケア商品の広告バナー",
    image: gallerySkincare,
    description: "新商品のローンチに合わせた広告バナーを制作し、売上に貢献。",
    label: "BEAUTY",
  },
  {
    number: "04",
    category: "LP・Webサイト",
    filterCategory: "LP・Webサイト",
    title: "レストランのコーポレートサイト",
    image: galleryRestaurant,
    description: "ブランドイメージの刷新と予約導線の最適化を目的としたサイトを制作。",
    label: "RESTAURANT",
  },
  {
    number: "05",
    category: "バナー・広告",
    filterCategory: "バナー・広告",
    title: "不動産分譲マンションの広告バナー",
    image: galleryRealestate,
    description: "物件の魅力をわかりやすく伝え、資料請求数の増加を実現。",
    label: "REAL ESTATE",
  },
  {
    number: "06",
    category: "ブランド・ロゴ",
    filterCategory: "ブランド・ロゴ",
    title: "オーガニックブランドのロゴ・VI制作",
    image: galleryLipgloss,
    description: "ブランドの世界観を表現するロゴとVIを制作し、一貫したブランド構築に貢献。",
    label: "BRANDING",
  },
];

const workTabs: string[] = ["すべて", "LP・Webサイト", "バナー・広告", "ブランド・ロゴ", "パンフレット・資料", "その他"];

const plans: Plan[] = [
  {
    name: "Starter",
    subtitle: "スタータープラン",
    price: "30",
    features: ["LP / バナー / 各種デザイン制作", "AI活用による複数案提案", "修正2回まで", "納期目安：2〜3週間"],
  },
  {
    name: "Standard",
    subtitle: "スタンダードプラン",
    price: "60",
    recommended: true,
    features: ["LP / Webサイト / 広告制作", "AI活用＋デザイナーによる最適化", "修正回数無制限", "納期目安：3〜5週間"],
  },
  {
    name: "Premium",
    subtitle: "プレミアムプラン",
    price: "100",
    features: ["Webサイト / ブランドサイト", "戦略設計 / コピーライティング含む", "AI活用＋オリジナルデザイン", "納期目安：1.5〜2ヶ月"],
  },
];

function GradientButton({
  children,
  href,
  className = "",
}: {
  children: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`animated-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-bold text-white shadow-[0_18px_45px_rgba(82,96,255,0.35)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(82,96,255,0.45)] focus:outline-none focus:ring-4 focus:ring-blue-300/40 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function DarkButton({
  children,
  href,
  className = "",
}: {
  children: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`animated-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-slate-950 px-6 py-3 text-sm font-black text-white shadow-[0_18px_45px_rgba(15,23,42,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function LightButton({
  children,
  href,
  className = "",
}: {
  children: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`animated-cta inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-slate-950/25 bg-white px-6 py-3 text-sm font-black text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:border-slate-950 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function OutlineButton({
  children,
  href,
  className = "",
}: {
  children: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-white/35 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function SectionTitle({
  title,
  dark = false,
}: {
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="text-center">
      <h2 className={`text-3xl font-black leading-tight sm:text-4xl ${dark ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <span className="mx-auto mt-4 block h-0.5 w-10 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-8">
        <a href="#" className="text-slate-950">
          <p className="text-2xl font-black tracking-tight sm:text-3xl">AIX Design</p>
          <p className="mt-1 text-sm font-black text-slate-800">AI × デザイン制作会社</p>
        </a>
        <nav aria-label="主要ナビゲーション" className="hidden items-center gap-10 text-sm font-black text-slate-950 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-blue-600">
              {item.label}
            </a>
          ))}
        </nav>
        <DarkButton href={lineUrl} className="hidden min-h-14 rounded-2xl px-8 lg:inline-flex">
          無料で相談する
        </DarkButton>
      </div>
    </header>
  );
}

function HeroCreativeWall() {
  const cards = [
    {
      image: gallerySkincare,
      title: "化粧品・スキンケア系バナー",
      className: "left-[4%] top-[7%] w-[36%] rotate-[-2deg]",
    },
    {
      image: gallerySeminar,
      title: "オンラインセミナーバナー",
      className: "left-[43%] top-[9%] w-[34%] rotate-[1deg]",
    },
    {
      image: galleryFitness,
      title: "女性フィットネスバナー",
      className: "right-[1%] top-[3%] w-[29%] rotate-[-2deg]",
    },
    {
      image: galleryBrand,
      title: "ブランドサイト風メインビジュアル",
      className: "left-[22%] top-[30%] w-[47%] rotate-[1deg]",
      large: true,
    },
    {
      image: galleryRestaurant,
      title: "飲食店・会席料理系バナー",
      className: "right-[0%] top-[34%] w-[31%] rotate-[2deg]",
    },
    {
      image: galleryRecruit,
      title: "採用サイトバナー",
      className: "left-[4%] top-[60%] w-[36%] rotate-[-2deg]",
    },
    {
      image: gallerySale,
      title: "セール・キャンペーンバナー",
      className: "left-[43%] top-[59%] w-[34%] rotate-[1deg]",
    },
    {
      image: galleryLipgloss,
      title: "リップグロス商品バナー",
      className: "right-[2%] top-[61%] w-[24%] rotate-[1deg]",
    },
    {
      image: galleryRealestate,
      title: "住宅・不動産系バナー",
      className: "right-[6%] bottom-[0%] w-[43%] rotate-[-1deg]",
    },
    {
      image: galleryFinance,
      title: "資産形成・金融セミナー系バナー",
      className: "left-[13%] bottom-[2%] w-[34%] rotate-[1deg]",
    },
  ];

  return (
    <div className="relative h-[520px] min-w-[640px] lg:h-[640px] lg:min-w-[760px]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(110,86,255,0.16),transparent_64%)] blur-2xl" aria-hidden="true" />
      {cards.map((card) => (
        <article
          key={card.title}
          className={`hero-gallery-card absolute overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)] ${card.className}`}
        >
          <img src={card.image} alt={card.title} className={`w-full object-cover ${card.large ? "aspect-[16/9]" : "aspect-[16/7]"}`} />
        </article>
      ))}
    </div>
  );
}

function App() {
  const [selectedWorkTab, setSelectedWorkTab] = useState("すべて");
  const filteredWorks = useMemo(() => {
    if (selectedWorkTab === "すべて") {
      return works;
    }

    return works.filter((work) => work.filterCategory === selectedWorkTab);
  }, [selectedWorkTab]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".site-scroll");
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root,
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [selectedWorkTab]);

  return (
    <main className="site-scroll bg-white text-slate-950">
      <section className="relative overflow-hidden bg-white text-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_56%_82%,rgba(112,86,255,0.14),transparent_34%),radial-gradient(circle_at_88%_10%,rgba(66,133,244,0.10),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fbff_72%,#ffffff_100%)]" />
        <Header />
        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-10 px-5 pb-10 pt-32 lg:grid-cols-[0.98fr_1.02fr] lg:px-8 lg:pb-0 lg:pt-28 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="z-10 max-w-3xl lg:max-w-2xl" data-reveal>
            <p className="text-lg font-black leading-relaxed text-transparent bg-gradient-to-r from-violet-600 via-blue-600 to-blue-500 bg-clip-text">
              スピードも、クオリティも、成果も。
            </p>
            <h1 className="mt-8 text-4xl font-black leading-[1.18] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
              AIXデザインで、
              <br />
              <span className="bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-600 bg-clip-text text-transparent">
                ビジネスを加速する
              </span>
              <br />
              クリエイティブを。
            </h1>
            <p className="mt-9 max-w-xl text-base font-bold leading-9 text-slate-800 sm:text-lg">
              生成AIのスピードと、デザイナーのクリエイティブ力を掛け合わせ、
              <br className="hidden sm:block" />
              LP・広告・Webサイトなどを短納期・高品質で制作します。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <DarkButton href={lineUrl} className="rounded-xl px-8">
                無料で相談する
              </DarkButton>
              <LightButton href="#works" className="rounded-xl px-8">
                制作実績を見る
              </LightButton>
            </div>
          </div>
          <div className="relative -mx-5 overflow-hidden pl-5 lg:-mr-64 lg:mx-0 lg:overflow-visible lg:pl-0" data-reveal>
            <HeroCreativeWall />
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9fc] px-5 py-14 lg:px-8" data-reveal>
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.64fr_1.36fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
              こんな課題、
              <br />
              ありませんか？
            </h2>
            <span className="mt-6 block h-0.5 w-10 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((problem) => {
              const Icon = problem.icon;
              return (
                <article key={problem.title} className="rich-card rounded-lg border border-slate-200/80 bg-white p-6 text-center shadow-[0_20px_50px_rgba(15,23,42,0.08)]" data-reveal>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-violet-200 text-violet-500">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <p className="mt-5 text-base font-black leading-7 text-slate-950">{problem.title}</p>
                </article>
              );
            })}
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-4xl text-center text-2xl font-black leading-relaxed text-slate-950 sm:text-3xl">
          私たちは、<span className="text-blue-600">AIの力</span>でその課題を解決します。
        </p>
      </section>

      <section id="service" className="bg-[#020b1c] px-5 py-16 text-white lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl">
          <SectionTitle dark title="AIを使うから速い。でも、全部AI任せじゃない。" />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {strengths.map((strength, index) => {
              const Icon = strength.icon;
              return (
                <article key={strength.title} className={`px-2 ${index > 0 ? "lg:border-l lg:border-white/18 lg:pl-10" : ""}`} data-reveal>
                  <Icon aria-hidden="true" className="h-16 w-16 text-blue-400" />
                  <h3 className="mt-6 text-2xl font-black">{strength.title}</h3>
                  <p className="mt-3 text-sm font-black text-white">{strength.subtitle}</p>
                  <p className="mt-6 max-w-sm text-sm font-medium leading-8 text-white/72">{strength.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="flow" className="bg-[#f8fafc] px-5 py-16 lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="制作の流れ" />
          <div className="mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="relative text-center" data-reveal>
                  {index < flowSteps.length - 1 ? (
                    <div className="absolute left-[calc(50%+42px)] top-12 hidden h-px w-[calc(100%-84px)] bg-slate-300 lg:block" aria-hidden="true">
                      <ArrowRight className="absolute -right-3 -top-2 h-4 w-4 text-slate-400" />
                    </div>
                  ) : null}
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-violet-500 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                    <Icon aria-hidden="true" className="h-9 w-9" />
                  </div>
                  <p className="mt-5 text-sm font-black text-blue-600">{step.number}</p>
                  <h3 className="mt-2 text-lg font-black text-slate-950">{step.title}</h3>
                  <p className="mx-auto mt-4 max-w-xs text-sm font-medium leading-7 text-slate-600">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="works" className="relative overflow-hidden bg-[#f7f9ff] px-5 py-16 lg:px-8 lg:py-20" data-reveal>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 text-[7rem] font-black leading-none text-blue-100/45 sm:text-[9rem]" aria-hidden="true">
          WORKS
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-sm font-black text-blue-600">制作実績</span>
            <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
              成果につながるデザインを、様々な業界で。
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base font-bold leading-8 text-slate-700">
              AIを活用したスピードと、デザイナーのクリエイティブ力で、
              <br className="hidden sm:block" />
              ビジネスの成長を加速させるデザインを生み出してきました。
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-black text-slate-800">
            {workTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedWorkTab(tab)}
                aria-pressed={selectedWorkTab === tab}
                className={`min-h-10 rounded-md px-6 transition ${
                  selectedWorkTab === tab
                    ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-[0_12px_28px_rgba(82,96,255,0.25)]"
                    : "bg-transparent hover:bg-white hover:text-blue-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredWorks.length > 0 ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {filteredWorks.map((work) => (
              <article key={work.number} className="rich-card group overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2 shadow-[0_20px_55px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,0.14)]" data-reveal>
                <div className="relative overflow-hidden rounded-lg bg-slate-100">
                  <img src={work.image} alt={`${work.title}の制作実績`} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute right-3 top-3 rounded bg-white/90 px-2 py-1 text-[10px] font-black uppercase tracking-wide text-slate-700">
                    {work.label}
                  </span>
                </div>
                <div className="px-3 pb-3 pt-4">
                  <p className="text-xs font-black text-blue-600">{work.category}</p>
                  <h3 className="mt-3 text-lg font-black text-slate-950">{work.title}</h3>
                  <p className="mt-3 min-h-10 text-sm font-medium leading-7 text-slate-600">{work.description}</p>
                  <a href="#works" className="mt-5 flex items-center justify-end gap-2 border-t border-slate-200 pt-4 text-sm font-black text-slate-950 transition group-hover:text-blue-600">
                    詳細を見る
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center">
              <p className="text-lg font-black text-slate-950">このカテゴリの実績は準備中です。</p>
              <p className="mt-3 text-sm font-bold text-slate-500">近日中に事例を追加予定です。</p>
            </div>
          )}

          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => setSelectedWorkTab("すべて")}
              className="inline-flex min-h-12 items-center justify-center gap-4 rounded-md border border-violet-500 bg-white px-10 py-3 text-sm font-black text-violet-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-50"
            >
              すべての実績を見る
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-[#f8fafc] px-5 py-16 lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="料金プラン" />
          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`rich-card relative rounded-lg border bg-white p-7 shadow-[0_20px_55px_rgba(15,23,42,0.08)] ${
                  plan.recommended ? "border-violet-500 ring-2 ring-blue-500/60" : "border-slate-200"
                }`}
              >
                {plan.recommended ? (
                  <span className="absolute -top-4 left-7 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-1 text-xs font-black text-white">
                    おすすめ
                  </span>
                ) : null}
                <div className="text-center">
                  <h3 className={`text-2xl font-black ${plan.recommended ? "text-blue-600" : "text-slate-950"}`}>{plan.name}</h3>
                  <p className="mt-1 text-xs font-black text-slate-500">{plan.subtitle}</p>
                  <p className="mt-8 text-5xl font-black tracking-tight text-slate-950">
                    {plan.price}
                    <span className="ml-1 text-base">万円〜</span>
                    <span className="ml-1 text-xs font-bold text-slate-500">（税抜）</span>
                  </p>
                </div>
                <ul className="mt-8 space-y-3 border-t border-slate-200 pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm font-bold leading-6 text-slate-700">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={lineUrl}
                  className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md border px-5 py-3 text-sm font-black transition ${
                    plan.recommended
                      ? "border-transparent bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-[0_18px_45px_rgba(82,96,255,0.28)]"
                      : "border-slate-300 bg-white text-slate-950 hover:border-slate-500"
                  }`}
                >
                  無料で相談する
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-xs font-bold text-slate-500">※上記は目安となります。ご要望に応じてお見積りいたします。</p>
        </div>
      </section>

      <section id="contact" className="relative bg-[#020b1c] px-5 py-14 text-white lg:px-8" data-reveal>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(111,66,255,0.28),transparent_30%),linear-gradient(115deg,#020814_0%,#07162d_60%,#020814_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-black leading-tight sm:text-4xl">まずは相談から。</h2>
            <p className="mt-4 text-xl font-black leading-relaxed text-white/92">「作りたい」を、最短距離でデザインへ。</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <GradientButton href={lineUrl}>無料で相談する</GradientButton>
              <OutlineButton href="#pricing">料金を見る</OutlineButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/12 bg-white/8 p-3 shadow-[0_18px_55px_rgba(0,0,0,0.26)]">
            <img src={heroImage} alt="AIX Designの相談イメージ" className="aspect-[16/7] w-full rounded-md object-cover" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
