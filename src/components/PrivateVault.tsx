import { useMemo, useState, type FormEvent } from "react";
import type { BlogArticle } from "../data/blogArticles";
import {
  MEMORY_BOXES,
  MEMORY_LENS_COPY,
  type MemoryBoxId,
  type MemorySpecimenImage,
  type RetrospectiveDimension,
} from "../data/memoryBoxes";
import "./MemoryField.css";
import type { Lang } from "../i18n/lang";
import type { AuthRole } from "../lib/auth";
import type { PortfolioProject } from "../types";
import { MathText } from "./MathText";
import { MemoryLightbox } from "./MemoryLightbox";
import { SiteLifeMark } from "./SiteBrand";
import { ThemeModeIcon } from "./ThemeModeIcon";
import "./PrivateVault.css";

interface PrivateVaultProps {
  lang: Lang;
  themeMode: "day" | "night";
  onThemeToggle: () => void;
  onLangChange: (lang: Lang) => void;
  authEnabled: boolean;
  authLoading: boolean;
  authBusy: boolean;
  authRole: AuthRole;
  userEmail: string | null;
  statusMessage: string | null;
  projects: PortfolioProject[];
  articles: BlogArticle[];
  onLogin: (email: string, password: string) => Promise<void>;
  onGoogleLogin: () => Promise<void>;
  onLogout: () => Promise<void>;
  onReturnPublic: () => void;
}

type VaultTab = "dossiers" | "chronology" | "projects" | "evidence";
type DimensionFilter = "all" | RetrospectiveDimension;

const DIMENSION_LABELS: Record<DimensionFilter, Record<Lang, string>> = {
  all: { zh: "全部 10 匣", en: "All 10" },
  pitfall: { zh: "踩过的坑", en: "Pitfalls" },
  missing: { zh: "当时所缺", en: "Missing" },
  lost: { zh: "一路失去", en: "Lost" },
  unfinished: { zh: "今日未竟", en: "Unfinished" },
  anchor: { zh: "双核锚点", en: "Dual Core" },
};

const SOURCE_LABELS: Record<string, Record<Lang, string>> = {
  "gpt-archive": { zh: "GPT 归档", en: "GPT Archive" },
  "claude-archive": { zh: "Claude 归档", en: "Claude Archive" },
  "claude-frames": { zh: "Claude Frames", en: "Claude Frames" },
  "freestyle-notes": { zh: "Freestyle 笔记", en: "Freestyle Notes" },
  "git-commit": { zh: "Git 提交", en: "Git Commit" },
};

/** Normalize mixed Chinese/dot/range dates (e.g. "2026.12.25–27", "2026.12 下旬", "2026-11-16") into sortable YYYY-MM-DD */
function toChronologySortKey(rawDate: string): string {
  const s = rawDate.trim();
  const yearMatch = s.match(/(\d{4})/);
  const year = yearMatch ? yearMatch[1] : "0000";

  // Extract month + optional day/range end
  const fullMatch = s.match(/(\d{4})[.\-/](\d{1,2})(?:[.\-/](\d{1,2}))?(?:\s*[–—-]\s*(?:(\d{1,2})[.\-/])?(\d{1,2}))?/);
  let month = fullMatch?.[2] ? fullMatch[2].padStart(2, "0") : "06";
  let day = "15";

  if (fullMatch?.[5]) {
    if (fullMatch[4]) month = fullMatch[4].padStart(2, "0");
    day = fullMatch[5].padStart(2, "0");
  } else if (fullMatch?.[3]) {
    day = fullMatch[3].padStart(2, "0");
  } else if (s.includes("下旬")) {
    day = "25";
  } else if (s.includes("中旬")) {
    day = "15";
  } else if (s.includes("上旬")) {
    day = "05";
  } else if (s.includes("春")) {
    month = "04";
    day = "15";
  } else if (s.includes("夏")) {
    month = "07";
    day = "15";
  } else if (s.includes("秋")) {
    month = "10";
    day = "15";
  } else if (s.includes("冬")) {
    month = "12";
    day = "15";
  }

  return `${year}-${month}-${day}`;
}

/**
 * Airtight owner-only gate. Vault data is NEVER mounted in the DOM unless
 * `authRole === "admin"`.
 */
export function PrivateVault(props: PrivateVaultProps) {
  if (props.authRole !== "admin") {
    return <PrivateVaultGate {...props} />;
  }
  return <PrivateVaultWorkbench {...props} />;
}

function PrivateVaultGate({
  lang,
  themeMode,
  onThemeToggle,
  onLangChange,
  authEnabled,
  authLoading,
  authBusy,
  authRole,
  userEmail,
  statusMessage,
  onLogin,
  onGoogleLogin,
  onLogout,
  onReturnPublic,
}: PrivateVaultProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password) return;
    void onLogin(email.trim(), password);
  };

  return (
    <main className="pv-gate-page" data-theme={themeMode}>
      <header className="pv-gate-header">
        <button type="button" className="pv-back-link" onClick={onReturnPublic}>
          ← {lang === "zh" ? "返回对外空间" : "Back to Public Space"}
        </button>
        <div className="pv-gate-utils">
          <button
            type="button"
            onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={lang === "zh" ? "切换主题" : "Toggle theme"}
          >
            <ThemeModeIcon mode={themeMode} />
          </button>
        </div>
      </header>

      <section className="pv-gate-card" aria-labelledby="pv-gate-title">
        <div className="pv-gate-mark">
          <SiteLifeMark />
          <span className="pv-gate-badge">
            {lang === "zh" ? "OWNER ONLY · PRIVATE VAULT" : "OWNER ONLY · PRIVATE VAULT"}
          </span>
        </div>

        <h1 id="pv-gate-title">
          {lang === "zh" ? "私人全量档案金库" : "Private Archive Vault"}
        </h1>

        {authLoading ? (
          <p className="pv-gate-desc">
            {lang === "zh" ? "正在核验管理员会话…" : "Verifying owner session…"}
          </p>
        ) : userEmail && authRole !== "admin" ? (
          <div className="pv-gate-denied">
            <p className="pv-gate-desc">
              {lang === "zh"
                ? "此空间仅对站点作者（admin）开放，包含未删节的全量对话、反思与工程数据。当前账号无访问权限。"
                : "This vault is strictly restricted to the site owner (admin) and holds unabridged dialogues, reflections, and full project archives. Your current account does not have access."}
            </p>
            <div className="pv-gate-account">
              <span>{userEmail}</span>
              <span className="pv-role-chip">{authRole}</span>
            </div>
            <div className="pv-gate-actions">
              <button
                type="button"
                className="pv-btn-primary"
                disabled={authBusy}
                onClick={() => void onLogout()}
              >
                {lang === "zh" ? "退出当前账号" : "Sign out"}
              </button>
              <button type="button" className="pv-btn-secondary" onClick={onReturnPublic}>
                {lang === "zh" ? "返回公开主页" : "Return to public site"}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="pv-gate-desc">
              {lang === "zh"
                ? "仅站点作者本人登录后可进入。未授权状态下不会渲染任何档案数据。"
                : "Sign in with the owner (admin) account to unlock the complete archive. No vault data is rendered before authentication."}
            </p>

            {!authEnabled ? (
              <p className="pv-gate-notice">
                {lang === "zh"
                  ? "当前环境未配置 Supabase 鉴权变量，私人金库保持锁定。"
                  : "Supabase auth is not configured in this environment; the private vault remains locked."}
              </p>
            ) : (
              <form className="pv-gate-form" onSubmit={handleSubmit}>
                <label>
                  <span>{lang === "zh" ? "管理员邮箱" : "Owner Email"}</span>
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="owner@wordm.us"
                  />
                </label>
                <label>
                  <span>{lang === "zh" ? "密码" : "Password"}</span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </label>

                {statusMessage ? <p className="pv-gate-status">{statusMessage}</p> : null}

                <div className="pv-gate-actions">
                  <button type="submit" className="pv-btn-primary" disabled={authBusy}>
                    {authBusy
                      ? lang === "zh" ? "登录中…" : "Signing in…"
                      : lang === "zh" ? "解锁私人金库" : "Unlock Vault"}
                  </button>
                  <button
                    type="button"
                    className="pv-btn-secondary"
                    disabled={authBusy}
                    onClick={() => void onGoogleLogin()}
                  >
                    {lang === "zh" ? "使用 Google 登录" : "Continue with Google"}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </section>
    </main>
  );
}

function PrivateVaultWorkbench({
  lang,
  themeMode,
  onThemeToggle,
  onLangChange,
  userEmail,
  projects,
  articles,
  onLogout,
  onReturnPublic,
}: PrivateVaultProps) {
  const [activeTab, setActiveTab] = useState<VaultTab>("dossiers");
  const [query, setQuery] = useState("");
  const [dimensionFilter, setDimensionFilter] = useState<DimensionFilter>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selectedBoxId, setSelectedBoxId] = useState<MemoryBoxId>("kernel");
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    specimens: readonly MemorySpecimenImage[];
    index: number;
  } | null>(null);

  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredBoxes = useMemo(() => {
    return MEMORY_BOXES.filter((box) => {
      if (dimensionFilter !== "all" && !box.badges.includes(dimensionFilter)) {
        return false;
      }
      if (sourceFilter !== "all" && !box.dialogues.some((d) => d.source === sourceFilter)) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        box.order,
        box.title.zh,
        box.title.en,
        box.projectCluster,
        box.coverQuestion.zh,
        box.coverQuestion.en,
        ...box.dialogues.flatMap((d) => [
          d.date,
          d.archiveRef,
          d.sourceTitle.zh,
          d.sourceTitle.en,
          d.myWords.zh,
          d.myWords.en,
          d.echoOrTurn?.zh ?? "",
          d.echoOrTurn?.en ?? "",
        ]),
        ...box.retrospectives.flatMap((r) => [r.headline.zh, r.headline.en, r.detail.zh, r.detail.en]),
        ...box.milestones.flatMap((m) => [m.date, m.event.zh, m.event.en]),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [dimensionFilter, normalizedQuery, sourceFilter]);

  const activeBox = useMemo(() => {
    const exact = filteredBoxes.find((b) => b.id === selectedBoxId);
    return exact ?? filteredBoxes[0] ?? MEMORY_BOXES[0];
  }, [filteredBoxes, selectedBoxId]);

  const masterChronology = useMemo(() => {
    type TimelineRow = {
      id: string;
      date: string;
      kind: "milestone" | "dialogue";
      boxOrder: string;
      boxId: MemoryBoxId;
      boxTitle: string;
      source?: string;
      archiveRef?: string;
      title: string;
      body: string;
      turn?: string;
    };
    const rows: TimelineRow[] = [];
    for (const box of MEMORY_BOXES) {
      for (let i = 0; i < box.milestones.length; i += 1) {
        const m = box.milestones[i];
        rows.push({
          id: `ms-${box.id}-${i}`,
          date: m.date,
          kind: "milestone",
          boxOrder: box.order,
          boxId: box.id,
          boxTitle: box.title[lang],
          title: m.event[lang],
          body: "",
        });
      }
      for (const d of box.dialogues) {
        rows.push({
          id: `dl-${box.id}-${d.id}`,
          date: d.date,
          kind: "dialogue",
          boxOrder: box.order,
          boxId: box.id,
          boxTitle: box.title[lang],
          source: SOURCE_LABELS[d.source]?.[lang] ?? d.source,
          archiveRef: d.archiveRef,
          title: d.sourceTitle[lang],
          body: d.myWords[lang],
          turn: d.echoOrTurn?.[lang],
        });
      }
    }
    rows.sort((a, b) => toChronologySortKey(b.date).localeCompare(toChronologySortKey(a.date)));
    return rows.filter((row) => {
      if (sourceFilter !== "all") {
        if (row.kind === "milestone") return false;
        const expectedLabel = SOURCE_LABELS[sourceFilter]?.[lang] ?? sourceFilter;
        if (row.source !== expectedLabel) return false;
      }
      if (!normalizedQuery) return true;
      return `${row.date} ${row.boxTitle} ${row.archiveRef ?? ""} ${row.title} ${row.body} ${row.turn ?? ""}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    });
  }, [lang, normalizedQuery, sourceFilter]);

  const filteredProjects = useMemo(() => {
    const matched = !normalizedQuery
      ? [...projects]
      : projects.filter((p) =>
          `${p.name} ${p.slug} ${p.summary} ${p.tagline} ${p.tags.join(" ")} ${p.subdomain}`
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        );
    matched.sort((a, b) => {
      const aLive = a.productionUrl ? 1 : 0;
      const bLive = b.productionUrl ? 1 : 0;
      if (aLive !== bLive) return bLive - aLive;
      const aCommit = a.lastCommitAt ?? "";
      const bCommit = b.lastCommitAt ?? "";
      if (aCommit !== bCommit) return bCommit.localeCompare(aCommit);
      if (a.activityScore !== b.activityScore) return b.activityScore - a.activityScore;
      return a.name.localeCompare(b.name);
    });
    return matched;
  }, [normalizedQuery, projects]);

  const allSpecimens = useMemo(() => {
    const items: Array<{ boxId: MemoryBoxId; boxOrder: string; boxTitle: string; specimen: MemorySpecimenImage }> = [];
    for (const box of MEMORY_BOXES) {
      for (const specimen of box.specimens) {
        if (
          !normalizedQuery ||
          `${box.title[lang]} ${specimen.alt[lang]} ${specimen.caption[lang]}`
            .toLocaleLowerCase()
            .includes(normalizedQuery)
        ) {
          items.push({
            boxId: box.id,
            boxOrder: box.order,
            boxTitle: box.title[lang],
            specimen,
          });
        }
      }
    }
    return items;
  }, [lang, normalizedQuery]);

  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return articles;
    return articles.filter((a) =>
      `${a.title[lang]} ${a.summary[lang]} ${a.category[lang]} ${a.date}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [articles, lang, normalizedQuery]);

  const totalDialogues = useMemo(
    () => MEMORY_BOXES.reduce((acc, box) => acc + box.dialogues.length, 0),
    [],
  );

  return (
    <div className="pv-shell" data-theme={themeMode}>
      <header className="pv-topbar">
        <div className="pv-brand-group">
          <button type="button" className="pv-back-link" onClick={onReturnPublic}>
            ← {lang === "zh" ? "对外空间" : "Public"}
          </button>
          <span className="pv-divider" aria-hidden="true">/</span>
          <div className="pv-title-mark">
            <span className="pv-vermilion-dot" aria-hidden="true" />
            <h1>{lang === "zh" ? "私人全量档案金库" : "Private Archive Vault"}</h1>
          </div>
          <span className="pv-stats-pill">
            {MEMORY_BOXES.length} {lang === "zh" ? "匣" : "Dossiers"} · {totalDialogues}{" "}
            {lang === "zh" ? "原话" : "Quotes"} · {projects.length}{" "}
            {lang === "zh" ? "项目" : "Projects"} · {articles.length}{" "}
            {lang === "zh" ? "文章" : "Articles"}
          </span>
        </div>

        <div className="pv-topbar-right">
          <input
            type="search"
            className="pv-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              lang === "zh"
                ? "全局检索：对话原话、档案号、项目、文章…"
                : "Search dialogues, archive IDs, projects, articles…"
            }
            aria-label={lang === "zh" ? "全局检索" : "Global archive search"}
          />
          <button type="button" className="pv-util-btn" onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}>
            {lang === "zh" ? "EN" : "中"}
          </button>
          <button type="button" className="pv-util-btn" onClick={onThemeToggle} aria-label="Toggle theme">
            <ThemeModeIcon mode={themeMode} />
          </button>
          <span className="pv-owner-email" title={userEmail ?? ""}>
            {userEmail}
          </span>
          <button type="button" className="pv-util-btn" onClick={() => void onLogout()}>
            {lang === "zh" ? "退出" : "Sign out"}
          </button>
        </div>
      </header>

      {/* Dual-Core Live Telemetry & Unfinished Redlines Ledger */}
      <section className="pv-telemetry-strip" aria-label={lang === "zh" ? "双核实测红线账本" : "Dual-core telemetry ledger"}>
        <div className="pv-telemetry-item">
          <span className="pv-tel-label">shengsheng-kernel · LOC</span>
          <strong className="pv-tel-warn">1796 / 1800</strong>
        </div>
        <div className="pv-telemetry-item">
          <span className="pv-tel-label">Offline Replay</span>
          <strong>2,210 calls · 0% mock leak</strong>
        </div>
        <div className="pv-telemetry-item">
          <span className="pv-tel-label">Brake Latency</span>
          <strong>&lt; 67ms</strong>
        </div>
        <div className="pv-telemetry-item">
          <span className="pv-tel-label">Freestyle · ui.drop_and_drift</span>
          <strong className="pv-tel-warn">1.639% (tuning)</strong>
        </div>
        <div className="pv-telemetry-item">
          <span className="pv-tel-label">Open Redline</span>
          <strong>S4 mind_delta_pct · causal_breaks</strong>
        </div>
      </section>

      {/* Sub-view Navigation */}
      <nav className="pv-subnav" aria-label={lang === "zh" ? "金库视图" : "Vault views"}>
        <button
          type="button"
          className={activeTab === "dossiers" ? "is-active" : ""}
          onClick={() => setActiveTab("dossiers")}
        >
          {lang === "zh" ? `十匣全档 (${filteredBoxes.length})` : `10 Dossiers (${filteredBoxes.length})`}
        </button>
        <button
          type="button"
          className={activeTab === "chronology" ? "is-active" : ""}
          onClick={() => setActiveTab("chronology")}
        >
          {lang === "zh" ? `编年总账 (${masterChronology.length})` : `Master Chronology (${masterChronology.length})`}
        </button>
        <button
          type="button"
          className={activeTab === "projects" ? "is-active" : ""}
          onClick={() => setActiveTab("projects")}
        >
          {lang === "zh" ? `全量项目库 (${filteredProjects.length})` : `All Projects (${filteredProjects.length})`}
        </button>
        <button
          type="button"
          className={activeTab === "evidence" ? "is-active" : ""}
          onClick={() => setActiveTab("evidence")}
        >
          {lang === "zh"
            ? `证据与文章索引 (${allSpecimens.length}图 / ${filteredArticles.length}文)`
            : `Specimens & Writing (${allSpecimens.length} / ${filteredArticles.length})`}
        </button>
      </nav>

      <main className="pv-main">
        {activeTab === "dossiers" ? (
          <div className="pv-dossiers-layout">
            <aside className="pv-dossiers-rail">
              <div className="pv-dim-filters">
                {(Object.keys(DIMENSION_LABELS) as DimensionFilter[]).map((dim) => (
                  <button
                    key={dim}
                    type="button"
                    className={dimensionFilter === dim ? "is-active" : ""}
                    onClick={() => setDimensionFilter(dim)}
                  >
                    {DIMENSION_LABELS[dim][lang]}
                  </button>
                ))}
              </div>
              <div className="pv-dim-filters">
                <button
                  type="button"
                  className={sourceFilter === "all" ? "is-active" : ""}
                  onClick={() => setSourceFilter("all")}
                >
                  {lang === "zh" ? "全部来源" : "All Sources"}
                </button>
                {Object.entries(SOURCE_LABELS).map(([key, labels]) => (
                  <button
                    key={key}
                    type="button"
                    className={sourceFilter === key ? "is-active" : ""}
                    onClick={() => setSourceFilter(key)}
                  >
                    {labels[lang]}
                  </button>
                ))}
              </div>
              <div className="pv-box-list">
                {filteredBoxes.map((box) => (
                  <button
                    key={box.id}
                    type="button"
                    className={`pv-box-item${activeBox.id === box.id ? " is-active" : ""}`}
                    onClick={() => setSelectedBoxId(box.id)}
                  >
                    <div className="pv-box-item-head">
                      <span className="pv-mono">{box.order}</span>
                      <span className="pv-mono">{box.period[lang]}</span>
                    </div>
                    <strong>{box.title[lang]}</strong>
                    <small>{box.projectCluster}</small>
                  </button>
                ))}
              </div>
            </aside>

            <article className="pv-dossier-detail">
              <header className="pv-dossier-head">
                <span className="pv-mono">
                  {activeBox.order} / 10 · {activeBox.period[lang]} · {activeBox.roleTag[lang]}
                </span>
                <h2>{activeBox.title[lang]}</h2>
                <p className="pv-cluster">{activeBox.projectCluster}</p>
                <blockquote className="pv-question">{activeBox.coverQuestion[lang]}</blockquote>
              </header>

              <section className="pv-section">
                <h3>{lang === "zh" ? `一手原话与现实转折 (${activeBox.dialogues.length})` : `Firsthand Dialogues (${activeBox.dialogues.length})`}</h3>
                <div className="pv-dialogue-grid">
                  {activeBox.dialogues.map((d) => (
                    <div key={d.id} className="pv-dialogue-card">
                      <div className="pv-dialogue-meta">
                        <span className="pv-mono">{d.date}</span>
                        <span className="pv-source-tag">{SOURCE_LABELS[d.source]?.[lang] ?? d.source}</span>
                        <span className="pv-mono">{d.archiveRef}</span>
                      </div>
                      <h4>{d.sourceTitle[lang]}</h4>
                      <p className="pv-quote-body">{d.myWords[lang]}</p>
                      {d.echoOrTurn ? (
                        <p className="pv-quote-turn">
                          <strong>{lang === "zh" ? "现实转折：" : "Reality turn: "}</strong>
                          {d.echoOrTurn[lang]}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              <section className="pv-section">
                <h3>{lang === "zh" ? "四维诚实解剖" : "Four-Dimension Retrospective"}</h3>
                <div className="pv-retro-grid">
                  {activeBox.retrospectives.map((r, idx) => (
                    <div key={`${activeBox.id}-retro-${idx}`} className={`pv-retro-card is-${r.dimension}`}>
                      <span className="pv-retro-tag">{DIMENSION_LABELS[r.dimension][lang]}</span>
                      <h4>{r.headline[lang]}</h4>
                      <p>{r.detail[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pv-section">
                <h3>{lang === "zh" ? `实拍视觉标本 (${activeBox.specimens.length})` : `Visual Specimens (${activeBox.specimens.length})`}</h3>
                <div className="pv-specimen-grid">
                  {activeBox.specimens.map((sp, spIdx) => (
                    <figure key={sp.id} className="pv-specimen-card">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({ specimens: activeBox.specimens, index: spIdx })
                        }
                      >
                        <img src={sp.src} alt={sp.alt[lang]} loading="lazy" />
                      </button>
                      <figcaption>{sp.caption[lang]}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section className="pv-section pv-two-col">
                <div>
                  <h3>{lang === "zh" ? "里程碑" : "Milestones"}</h3>
                  <ul className="pv-milestone-list">
                    {activeBox.milestones.map((m, idx) => (
                      <li key={`${activeBox.id}-m-${idx}`}>
                        <span className="pv-mono">{m.date}</span>
                        <span>{m.event[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>{lang === "zh" ? "因果连线" : "Causal Edges"}</h3>
                  <div className="pv-causal-list">
                    {activeBox.causalEdges.map((edge) => {
                      const target = MEMORY_BOXES.find((b) => b.id === edge.targetBoxId);
                      if (!target) return null;
                      return (
                        <button
                          key={`${activeBox.id}-${edge.targetBoxId}`}
                          type="button"
                          className="pv-causal-btn"
                          onClick={() => setSelectedBoxId(target.id)}
                        >
                          <span>→ {target.order} {target.title[lang]}</span>
                          <small>{edge.relationLabel[lang]}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </article>
          </div>
        ) : null}

        {activeTab === "chronology" ? (
          <div className="pv-chronology-list">
            {masterChronology.map((row) => (
              <div key={row.id} className={`pv-chrono-row is-${row.kind}`}>
                <div className="pv-chrono-date">
                  <span className="pv-mono">{row.date}</span>
                  <button
                    type="button"
                    className="pv-chrono-box-link"
                    onClick={() => {
                      setSelectedBoxId(row.boxId);
                      setActiveTab("dossiers");
                    }}
                  >
                    {row.boxOrder} {row.boxTitle}
                  </button>
                </div>
                <div className="pv-chrono-body">
                  <div className="pv-chrono-head">
                    <span className="pv-source-tag">
                      {row.kind === "milestone"
                        ? lang === "zh" ? "里程碑" : "Milestone"
                        : row.source}
                    </span>
                    {row.archiveRef ? <span className="pv-mono">{row.archiveRef}</span> : null}
                  </div>
                  <h4>{row.title}</h4>
                  {row.body ? <p>{row.body}</p> : null}
                  {row.turn ? <p className="pv-quote-turn">{row.turn}</p> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "projects" ? (
          <div className="pv-projects-table-wrap">
            <table className="pv-projects-table">
              <thead>
                <tr>
                  <th>{lang === "zh" ? "项目" : "Project"}</th>
                  <th>{lang === "zh" ? "分类" : "Category"}</th>
                  <th>{lang === "zh" ? "子域名" : "Subdomain"}</th>
                  <th>{lang === "zh" ? "更新" : "Updated"}</th>
                  <th>{lang === "zh" ? "入口" : "Links"}</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <strong>{project.name}</strong>
                      <p className="pv-table-desc">{project.summary || project.tagline}</p>
                    </td>
                    <td><span className="pv-mono">{project.tags.slice(0, 2).join(" · ") || "—"}</span></td>
                    <td><span className="pv-mono">{project.subdomain || "—"}</span></td>
                    <td><span className="pv-mono">{project.lastCommitAt ? project.lastCommitAt.slice(0, 10) : "—"}</span></td>
                    <td className="pv-table-links">
                      {project.productionUrl ? (
                        <a href={project.productionUrl} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      ) : project.subdomainUrl ? (
                        <a href={project.subdomainUrl} target="_blank" rel="noreferrer">
                          Subdomain ↗
                        </a>
                      ) : null}
                      {project.sourceUrl ? (
                        <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                          Repo ↗
                        </a>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {activeTab === "evidence" ? (
          <div className="pv-evidence-split">
            <section className="pv-section">
              <h3>{lang === "zh" ? `全量视觉证据库 (${allSpecimens.length})` : `All Visual Specimens (${allSpecimens.length})`}</h3>
              <div className="pv-specimen-grid">
                {allSpecimens.map(({ boxOrder, boxTitle, specimen }, idx) => (
                  <figure key={specimen.id} className="pv-specimen-card">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          specimens: allSpecimens.map((item) => item.specimen),
                          index: idx,
                        })
                      }
                    >
                      <img src={specimen.src} alt={specimen.alt[lang]} loading="lazy" />
                    </button>
                    <figcaption>
                      <span className="pv-mono">{boxOrder} {boxTitle}</span>
                      <span>{specimen.caption[lang]}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="pv-section">
              <h3>{lang === "zh" ? `全量文章索引 (${filteredArticles.length})` : `All Articles (${filteredArticles.length})`}</h3>
              <div className="pv-articles-list">
                {filteredArticles.map((article) => {
                  const isExpanded = expandedArticleId === article.id;
                  return (
                    <div key={article.id} className={`pv-article-card${isExpanded ? " is-expanded" : ""}`}>
                      <button
                        type="button"
                        className="pv-article-row"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedArticleId(isExpanded ? null : article.id)}
                      >
                        <span className="pv-mono">{article.date}</span>
                        <span className="pv-source-tag">{article.category[lang]}</span>
                        <strong>{article.title[lang]}</strong>
                        <span className="pv-article-summary">{article.summary[lang]}</span>
                      </button>
                      {isExpanded ? (
                        <div className="pv-article-body">
                          <div className="pv-article-body-actions">
                            <a href={`/blog?lang=${lang}&article=${encodeURIComponent(article.id)}`}>
                              {lang === "zh" ? "在阅读台打开原文 →" : "Open in reader →"}
                            </a>
                          </div>
                          {article.blocks?.length
                            ? article.blocks.map((block, bIdx) => {
                                if (block.type === "heading") {
                                  return <h4 key={bIdx}><MathText text={block.text[lang]} /></h4>;
                                }
                                if (block.type === "list") {
                                  return (
                                    <ul key={bIdx}>
                                      {block.items.map((item, iIdx) => (
                                        <li key={iIdx}><MathText text={item[lang]} /></li>
                                      ))}
                                    </ul>
                                  );
                                }
                                if (block.type === "figure") {
                                  return (
                                    <figure key={bIdx} className="pv-article-figure">
                                      <img src={block.src} alt={block.alt[lang]} loading="lazy" />
                                      {block.caption[lang] ? (
                                        <figcaption><MathText text={block.caption[lang]} /></figcaption>
                                      ) : null}
                                    </figure>
                                  );
                                }
                                return <p key={bIdx}><MathText text={block.text[lang]} /></p>;
                              })
                            : article.paragraphs.map((para, pIdx) => (
                                <p key={pIdx}><MathText text={para[lang]} /></p>
                              ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : null}
      </main>

      {lightboxState ? (
        <MemoryLightbox
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          specimens={lightboxState.specimens}
          index={lightboxState.index}
          onIndexChange={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onClose={() => setLightboxState(null)}
        />
      ) : null}
    </div>
  );
}
