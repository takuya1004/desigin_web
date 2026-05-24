import {
  ArrowRight,
  Clock3,
  ImagePlus,
  MessageCircle,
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
import heroGalleryBrand from "./assets/gallery-hd-jpg/brand.jpg";
import heroGalleryFinance from "./assets/gallery-hd-jpg/finance.jpg";
import heroGalleryFitness from "./assets/gallery-hd-jpg/fitness.jpg";
import heroGalleryLipgloss from "./assets/gallery-hd-jpg/lipgloss.jpg";
import heroGalleryRealestate from "./assets/gallery-hd-jpg/realestate.jpg";
import heroGalleryRecruit from "./assets/gallery-hd-jpg/recruit.jpg";
import heroGalleryRestaurant from "./assets/gallery-hd-jpg/restaurant.jpg";
import heroGallerySale from "./assets/gallery-hd-jpg/sale.jpg";
import heroGallerySeminar from "./assets/gallery-hd-jpg/seminar.jpg";
import heroGallerySkincare from "./assets/gallery-hd-jpg/skincare.jpg";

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
  number: string;
  title: string;
  description: string;
};

type ProcessItem = {
  number: string;
  title: string;
  image: string;
  stat?: string;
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

type Faq = {
  question: string;
  answer: string;
};

type ComparisonRow = {
  traditional: string;
  service: string;
};

const navItems: NavItem[] = [
  { label: "サービス", href: "#service" },
  { label: "制作実績", href: "#works" },
  { label: "FAQ", href: "#faq" },
  { label: "会社概要", href: "#contact" },
];

const problems: Problem[] = [
  { icon: ImagePlus, title: "イメージを伝えるのが難しい" },
  { icon: Clock3, title: "何度も打合せする時間がない" },
  { icon: Wand2, title: "依頼してみないと完成形がわからない" },
  { icon: MessageCircle, title: "制作会社とのやり取りが負担" },
];

const strengths: Strength[] = [
  {
    number: "01",
    title: "完成イメージを見る",
    description: "業種や目的に合わせた完成サンプルを多数掲載。",
  },
  {
    number: "02",
    title: "必要事項を入力して発注",
    description: "目的・テキスト・希望内容を入力するだけ。",
  },
  {
    number: "03",
    title: "デザインを受け取る",
    description: "制作後、そのまま納品。必要に応じて調整対応。",
  },
];

const comparisonRows: ComparisonRow[] = [
  { traditional: "打合せが多い", service: "選ぶだけ" },
  { traditional: "要件整理が必要", service: "完成形から選択" },
  { traditional: "納品まで不透明", service: "イメージが見える" },
  { traditional: "工数が大きい", service: "オンライン完結" },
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

const faqs: Faq[] = [
  {
    question: "本当に打合せ不要ですか？",
    answer: "基本はフォーム入力だけで進行できます。細かな相談が必要な場合のみ、オンラインで最小限の確認を行います。",
  },
  {
    question: "修正は何回できますか？",
    answer: "プランごとに修正回数が異なります。Starterは2回まで、Standard以上は内容に応じて柔軟に対応します。",
  },
  {
    question: "オリジナル性はありますか？",
    answer: "はい。完成イメージをベースにしながら、業種・目的・ブランドに合わせてデザイナーが調整します。",
  },
  {
    question: "納期はどれくらい？",
    answer: "制作内容によりますが、LPやバナーは最短2〜3週間が目安です。お急ぎの場合もご相談ください。",
  },
  {
    question: "素材がなくても大丈夫？",
    answer: "大丈夫です。写真や文章がない場合も、こちらで構成案や仮素材を用意しながら進められます。",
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

function OpeningAnimation() {
  return (
    <div className="opening-screen" aria-hidden="true">
      <div className="opening-grid" />
      <div className="opening-beam opening-beam-primary" />
      <div className="opening-beam opening-beam-secondary" />
      <div className="opening-content">
        <span className="opening-kicker">AI DESIGN ORDER</span>
        <p className="opening-logo">AIX Design</p>
        <span className="opening-line" />
        <p className="opening-copy">完成イメージから、デザイン発注へ。</p>
      </div>
    </div>
  );
}

function HeroCreativeWall() {
  const cards = [
    {
      image: heroGallerySkincare,
      title: "化粧品・スキンケア系バナー",
      className: "left-[4%] top-[7%] w-[36%] rotate-[-2deg]",
    },
    {
      image: heroGallerySeminar,
      title: "オンラインセミナーバナー",
      className: "left-[43%] top-[9%] w-[34%] rotate-[1deg]",
    },
    {
      image: heroGalleryFitness,
      title: "女性フィットネスバナー",
      className: "right-[1%] top-[3%] w-[29%] rotate-[-2deg]",
    },
    {
      image: heroGalleryBrand,
      title: "ブランドサイト風メインビジュアル",
      className: "left-[22%] top-[30%] w-[47%] rotate-[1deg]",
      large: true,
    },
    {
      image: heroGalleryRestaurant,
      title: "飲食店・会席料理系バナー",
      className: "right-[0%] top-[34%] w-[31%] rotate-[2deg]",
    },
    {
      image: heroGalleryRecruit,
      title: "採用サイトバナー",
      className: "left-[4%] top-[60%] w-[36%] rotate-[-2deg]",
    },
    {
      image: heroGallerySale,
      title: "セール・キャンペーンバナー",
      className: "left-[43%] top-[59%] w-[34%] rotate-[1deg]",
    },
    {
      image: heroGalleryLipgloss,
      title: "リップグロス商品バナー",
      className: "right-[2%] top-[61%] w-[24%] rotate-[1deg]",
    },
    {
      image: heroGalleryRealestate,
      title: "住宅・不動産系バナー",
      className: "right-[6%] bottom-[0%] w-[43%] rotate-[-1deg]",
    },
    {
      image: heroGalleryFinance,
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
    <>
      <OpeningAnimation />
      <main className="site-scroll bg-white text-slate-950">
      <section className="relative overflow-hidden bg-white text-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_56%_82%,rgba(112,86,255,0.14),transparent_34%),radial-gradient(circle_at_88%_10%,rgba(66,133,244,0.10),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fbff_72%,#ffffff_100%)]" />
        <Header />
        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-10 px-5 pb-10 pt-32 lg:grid-cols-[0.98fr_1.02fr] lg:px-8 lg:pb-0 lg:pt-28 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="z-10 max-w-3xl lg:max-w-2xl" data-reveal>
            <p className="text-lg font-black leading-relaxed text-transparent bg-gradient-to-r from-violet-600 via-blue-600 to-blue-500 bg-clip-text">
              打合せなし。最短で、理想のデザインへ。
            </p>
            <h1 className="mt-8 text-4xl font-black leading-[1.18] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
              完成イメージを見て、
              <br />
              <span className="bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-600 bg-clip-text text-transparent">
                そのまま発注。
              </span>
            </h1>
            <p className="mt-9 max-w-xl text-base font-bold leading-9 text-slate-800 sm:text-lg">
              完成イメージを見ながら選ぶだけ。
              <br className="hidden sm:block" />
              面倒な打合せや認識合わせを減らし、オンラインでかんたんにデザインを依頼できます。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <DarkButton href="#works" className="rounded-xl px-8">
                完成イメージを見る
              </DarkButton>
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
              こんなお悩み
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
        <div className="mx-auto mt-12 max-w-4xl text-center">
          <p className="text-xl font-black leading-relaxed text-slate-950 sm:text-2xl">私たちは、</p>
          <p className="mt-3 text-2xl font-black leading-relaxed text-slate-950 sm:text-3xl">
            「<span className="text-blue-600">完成イメージを見て選ぶ</span>」
            <br />
            新しいデザイン発注体験を提供します。
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="デザイン発注を、もっとシンプルに。" />
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <div className="grid grid-cols-2 bg-slate-950 text-sm font-black text-white sm:text-base">
              <div className="border-r border-white/12 px-5 py-4 text-center">従来</div>
              <div className="bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-4 text-center">このサービス</div>
            </div>
            <div className="divide-y divide-slate-100">
              {comparisonRows.map((row) => (
                <div key={row.traditional} className="grid grid-cols-2">
                  <div className="border-r border-slate-100 bg-slate-50 px-5 py-5 text-center text-sm font-bold leading-7 text-slate-500 sm:text-base">
                    {row.traditional}
                  </div>
                  <div className="px-5 py-5 text-center text-sm font-black leading-7 text-slate-950 sm:text-base">
                    {row.service}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="service" className="bg-[#020b1c] px-5 py-16 text-white lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-7xl">
          <SectionTitle dark title="選ぶ、発注する、受け取る。" />
          <p className="mt-5 text-center text-xl font-black text-white/86 sm:text-2xl">シンプルな3ステップ。</p>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {strengths.map((strength, index) => {
              return (
                <article key={strength.title} className={`px-2 ${index > 0 ? "lg:border-l lg:border-white/18 lg:pl-10" : ""}`} data-reveal>
                  <span className="text-5xl font-black leading-none text-blue-400/90">{strength.number}</span>
                  <h3 className="mt-7 text-2xl font-black">{strength.title}</h3>
                  <p className="mt-5 max-w-sm text-sm font-medium leading-8 text-white/72">{strength.description}</p>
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

      <section id="faq" className="bg-white px-5 py-16 lg:px-8 lg:py-20" data-reveal>
        <div className="mx-auto max-w-4xl">
          <SectionTitle title="よくある質問" />
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rich-card rounded-xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
                data-reveal
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-lg font-black text-slate-950">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl leading-none text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-5 border-t border-slate-100 pt-5 text-sm font-bold leading-8 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative bg-[#020b1c] px-5 py-14 text-white lg:px-8" data-reveal>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(111,66,255,0.28),transparent_30%),linear-gradient(115deg,#020814_0%,#07162d_60%,#020814_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              思い描くより、
              <br />
              見て選ぶ。
            </h2>
            <p className="mt-4 text-xl font-black leading-relaxed text-white/92">
              完成イメージを見ながら、
              <br className="hidden sm:block" />
              かんたんにデザインを発注してみませんか。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <GradientButton href="#works">完成イメージを見る</GradientButton>
              <OutlineButton href={lineUrl}>無料ではじめる</OutlineButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/12 bg-white/8 p-3 shadow-[0_18px_55px_rgba(0,0,0,0.26)]">
            <img src={heroImage} alt="AIX Designの相談イメージ" className="aspect-[16/7] w-full rounded-md object-cover" />
          </div>
        </div>
      </section>
      </main>
    </>
  );
}

export default App;
