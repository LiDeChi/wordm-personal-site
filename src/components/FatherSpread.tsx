import { useCallback, useEffect, useRef, useState } from "react";
import type { BlogArticle, BlogContentBlock } from "../data/blogArticles";
import { isCausalNodeId, type CausalNodeId } from "../data/causalLandscape";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { CONTACT_EMAIL, SHELL_COPY, siteTabHref } from "../lib/site-shell";
import { CausalPanorama } from "./CausalPanorama";
import { MathText } from "./MathText";
import { SiteLifeMark } from "./SiteBrand";
import { FountMusicPlayer } from "./FountMusicPlayer";
import { SocialLinks } from "./SocialLinks";
import { ThemeModeIcon } from "./ThemeModeIcon";
import "./FatherSpread.css";

export type FatherSpreadProps = {
  article: BlogArticle | null;
  articles?: BlogArticle[];
  onReturn: () => void;
  onArticleOpen: (articleId: string) => void;
  lang: Lang;
  themeMode: "day" | "night";
  onThemeToggle: () => void;
  onLangChange: (lang: Lang) => void;
  isAdmin?: boolean;
  onOpenVault?: () => void;
};

function readInitialFocalEra(): 0 | 1 | 2 | 3 | 4 {
  const stratum = new URLSearchParams(window.location.search).get("stratum");
  if (stratum === "space-files") return 1;
  if (stratum === "perspective") return 2;
  if (stratum === "falsification") return 3;
  if (stratum === "convergence") return 4;
  return 0;
}

function readRequestedNodeId(): CausalNodeId | null {
  const params = new URLSearchParams(window.location.search);
  if (window.location.pathname.startsWith("/blog") && params.has("article")) return null;
  const view = params.get("view");
  if (view === "login" || view === "about" || view === "vault") return null;
  const raw = params.get("node");
  if (!raw) {
    switch (params.get("card")) {
      case "ringbook": return "e2";
      case "museum-book": return "museum";
      case "wanjuan": return "wanjuan";
      case "alife": return "e3";
    }
  }
  if (raw === "a2") return "a1"; // Older Freestyle links now open the shared work.
  return isCausalNodeId(raw) ? raw : null;
}

function writeNodeParam(nodeId: CausalNodeId | null) {
  const next = new URL(window.location.href);
  if (nodeId) next.searchParams.set("node", nodeId);
  else next.searchParams.delete("node");
  next.searchParams.delete("card");
  next.searchParams.delete("box");
  next.searchParams.delete("stratum");
  next.searchParams.delete("mode");
  if (next.href === window.location.href) return;
  window.history.pushState({}, "", next);
}

function articleBlocks(article: BlogArticle): BlogContentBlock[] {
  return article.blocks?.length
    ? article.blocks
    : article.paragraphs.map((text) => ({ type: "paragraph", text }));
}

function ArticleBody({ article, lang }: { article: BlogArticle; lang: Lang }) {
  return (
    <>
      <h2>{article.title[lang]}</h2>
      <p className="father-kind">
        {article.category[lang]} · {article.date}
      </p>
      {articleBlocks(article).map((block, index) => {
        const key = `${article.id}-${index}`;
        if (block.type === "heading") {
          return <h3 key={key}><MathText text={block.text[lang]} /></h3>;
        }
        if (block.type === "list") {
          return (
            <ul key={key}>
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}><MathText text={item[lang]} /></li>
              ))}
            </ul>
          );
        }
        if (block.type === "figure") {
          return (
            <figure key={key}>
              <img src={block.src} alt={block.alt[lang]} loading="lazy" />
              {block.caption[lang].trim() ? (
                <figcaption><MathText text={block.caption[lang]} /></figcaption>
              ) : null}
            </figure>
          );
        }
        return (
          <p key={key} className={block.type === "callout" ? "father-callout" : undefined}>
            <MathText text={block.text[lang]} />
          </p>
        );
      })}
    </>
  );
}

export function FatherSpread({
  article,
  articles,
  onReturn,
  onArticleOpen,
  lang,
  themeMode,
  onThemeToggle,
  onLangChange,
  isAdmin = false,
  onOpenVault,
}: FatherSpreadProps) {
  const copy = SHELL_COPY[lang];
  const [initialFocalEra] = useState(readInitialFocalEra);
  const [activeNodeId, setActiveNodeId] = useState(readRequestedNodeId);
  const [socialOpen, setSocialOpen] = useState(false);
  const [note, setNote] = useState("");
  const noteTimer = useRef(0);

  useEffect(() => {
    const onPopState = () => {
      setActiveNodeId(readRequestedNodeId());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const selectNode = useCallback((nodeId: CausalNodeId | null) => {
    setActiveNodeId(nodeId);
    writeNodeParam(nodeId);
  }, []);

  useEffect(() => {
    if (!onOpenVault) return;
    const onVaultShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if ((event.altKey || event.shiftKey) && !event.metaKey && !event.ctrlKey && event.key.toLowerCase() === "v") {
        event.preventDefault();
        onOpenVault();
      }
    };
    window.addEventListener("keydown", onVaultShortcut);
    return () => window.removeEventListener("keydown", onVaultShortcut);
  }, [onOpenVault]);

  useEffect(() => () => window.clearTimeout(noteTimer.current), []);

  useEffect(() => {
    if (!article) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onReturn();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [article, onReturn]);

  async function shareArticle(article: BlogArticle) {
    const link = new URL(siteTabHref("blog", lang), window.location.origin);
    link.searchParams.set("article", article.id);
    const url = link.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title[lang], text: article.summary[lang], url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote(lang === "zh" ? "已复制" : "Copied");
    } catch {
      setNote(lang === "zh" ? "复制未成功" : "Copy failed");
    }
    window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setNote(""), 1800);
  }

  return (
    <div className={article ? "father-spread is-reading" : "father-spread is-home"}>
      <div className="father-frame">
        <header className="father-mast">
          <a
            className="father-brand-link"
            href={withSiteParams("/", { lang })}
            aria-current={!article ? "page" : undefined}
          >
            <span className="father-brand-mark" aria-hidden="true">
              <SiteLifeMark />
            </span>
            <span className="father-brand-text">
              <strong className="father-brand-name">{lang === "zh" ? "简永杰" : "Jian Yongjie"}</strong>
              <span className="father-brand-sub">
                {!article
                  ? (lang === "zh" ? "生生的来路" : "The Making of ShengSheng")
                  : (lang === "zh" ? "思想与工程探索" : "Thought & Engineering")}
              </span>
            </span>
          </a>
        </header>

        {article ? (
          <div className="father-desk is-focused">
            <button type="button" className="father-back" onClick={onReturn}>{lang === "zh" ? "收回" : "Back"}</button>
            <div className="father-slot is-expanded is-focused">
              <article className="father-module is-open" key={article.id} tabIndex={0} aria-label={article.title[lang]}>
                <div className="father-page"><ArticleBody article={article} lang={lang} /></div>
              </article>
              <div className="father-tools">
                <button type="button" onClick={() => void shareArticle(article)}>
                  {note || (lang === "zh" ? "分享" : "Share")}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <CausalPanorama
            lang={lang}
            articles={articles}
            activeNodeId={activeNodeId}
            initialFocalEra={initialFocalEra}
            onSelectNode={selectNode}
            onOpenArticle={onArticleOpen}
          />
        )}

        <aside className={`father-side${socialOpen ? " is-social-open" : ""}`} aria-label={copy.railAria}>
          <div className="father-rail">
            <button type="button" aria-label={copy.langAria} onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}>{lang === "zh" ? "中" : "EN"}</button>
            <button type="button" aria-label={themeMode === "night" ? copy.themeToDayAria : copy.themeToNightAria} aria-pressed={themeMode === "night"} onClick={onThemeToggle}><ThemeModeIcon mode={themeMode} /></button>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label={copy.footerContact}>{lang === "zh" ? "聊聊" : "Hi"}</a>
            <button className="father-social-trigger" type="button" aria-label={copy.socialAria} aria-expanded={socialOpen} aria-controls="father-social" onClick={() => setSocialOpen((current) => !current)}>···</button>
            {onOpenVault ? (
              <button
                className={`father-vault-trigger${isAdmin ? " is-admin" : ""}`}
                type="button"
                aria-label={lang === "zh" ? "私人档案金库" : "Private Vault"}
                title={lang === "zh" ? "私人档案金库 (Shift+V)" : "Private Vault (Shift+V)"}
                onClick={onOpenVault}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                {isAdmin ? <span className="father-vault-dot" aria-hidden="true" /> : null}
              </button>
            ) : null}
          </div>
          <FountMusicPlayer lang={lang} />
          <div className="father-social" id="father-social">
            <SocialLinks ariaLabel={copy.socialAria} className="fount-social-links" linkClassName="fount-social-link" />
          </div>
        </aside>
      </div>
    </div>
  );
}
