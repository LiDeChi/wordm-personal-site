import { useEffect, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  FEATURE,
  getMonumentById,
  type CausalMonument,
  type CausalNodeId,
} from "../data/causalLandscape";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import {
  AUTHORS_PIPELINE_BLOCKS,
  CHARTER_GROUPS,
  ENGINEERING_GUARDRAILS,
  FALSIFICATION_TEST,
  FREESTYLE_BLOCKS,
  KEY_SCENARIOS,
  MIND_SECTION,
  PERCEPTION_BLOCKS,
  SHENGSHENG_MANIFESTO,
  SHENGSHENG_TOC,
  STATE_BOUNDARIES,
  THREE_REPO_ROLES,
} from "../data/shengshengDossier";
import { CONVERGENCE_HOPS, SYSTEMIC_LESSONS } from "../data/trajectoryArchive";
import type { Lang } from "../i18n/lang";
import { MemoryLightbox } from "./MemoryLightbox";

interface ShengShengDossierProps {
  work: CausalMonument;
  lang: Lang;
  index: number;
  setIndex: (next: number) => void;
  onSelectNode: (id: CausalNodeId | null) => void;
  onCiteArticle: (articleId: string) => void;
  onOpenQuotes: () => void;
}

export function ShengShengDossier({
  work,
  lang,
  index,
  setIndex,
  onSelectNode,
  onCiteArticle,
  onOpenQuotes,
}: ShengShengDossierProps) {
  const zh = lang === "zh";
  const tocRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isManualScrollRef = useRef(false);
  const manualTimerRef = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState(SHENGSHENG_TOC[0].id);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [zoomHost, setZoomHost] = useState<HTMLDialogElement | null>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);

  const frame = work.gallery[index] ?? work.gallery[0];
  const incomingLinks = CAUSAL_EDGES.filter((e) => e.to === work.id);

  useEffect(() => {
    const container = bodyRef.current;
    if (!container) return;
    const sections = SHENGSHENG_TOC.map((item) =>
      container.querySelector<HTMLElement>(`#${item.id}`),
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { root: container, rootMargin: "-10% 0px -68% 0px", threshold: 0.01 },
    );

    const onScrollEnd = () => {
      if (isManualScrollRef.current) return;
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 24) {
        setActiveSection(SHENGSHENG_TOC[SHENGSHENG_TOC.length - 1].id);
      }
    };

    sections.forEach((sec) => observer.observe(sec));
    container.addEventListener("scroll", onScrollEnd, { passive: true });
    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", onScrollEnd);
      if (manualTimerRef.current !== null) window.clearTimeout(manualTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const toc = tocRef.current;
    if (!toc || toc.scrollWidth <= toc.clientWidth + 2) return;
    const activeBtn = toc.querySelector<HTMLButtonElement>('[aria-current="true"]');
    activeBtn?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [activeSection]);

  function scrollToSection(id: string) {
    const container = bodyRef.current;
    const target = container?.querySelector<HTMLElement>(`#${id}`);
    if (!container || !target) return;
    isManualScrollRef.current = true;
    if (manualTimerRef.current !== null) window.clearTimeout(manualTimerRef.current);
    manualTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
      manualTimerRef.current = null;
    }, 850);
    setActiveSection(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nextTop =
      container.scrollTop +
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top -
      20;
    container.scrollTo({
      top: Math.max(0, nextTop),
      behavior: reduced ? "instant" : "smooth",
    });
  }

  function toggleGroup(id: string) {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const allExpanded = CHARTER_GROUPS.every((g) => expandedGroups[g.id]);
  function toggleAllGroups() {
    const nextState = !allExpanded;
    const map: Record<string, boolean> = {};
    CHARTER_GROUPS.forEach((g) => {
      map[g.id] = nextState;
    });
    setExpandedGroups(map);
  }

  return (
    <>
      <div className="cp-dossier" inert={!!zoomHost}>
        <nav ref={tocRef} className="cp-dossier-toc" aria-label={zh ? "生生目录" : "ShengSheng sections"}>
          {SHENGSHENG_TOC.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-current={activeSection === item.id ? "true" : undefined}
              onClick={() => scrollToSection(item.id)}
            >
              <span>{item.index}</span>
              <strong>{item.label[lang]}</strong>
            </button>
          ))}
        </nav>

        <div className="cp-dossier-body" ref={bodyRef}>
          {/* Banner */}
          <header className="cp-dossier-hero">
            <p className="cp-dossier-lead">{SHENGSHENG_MANIFESTO.lead[lang]}</p>
            <blockquote className="cp-dossier-charter">
              <p>{SHENGSHENG_MANIFESTO.charterQuote[lang]}</p>
              <p className="cp-dossier-motto">{SHENGSHENG_MANIFESTO.kernelMotto[lang]}</p>
            </blockquote>
          </header>

          {/* 01 Essence & Three-Layer Causal Loop */}
          <section id="ss-essence" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>01</span>
              <h3>{zh ? "本质定位与三层因果闭环" : "Essence & Three-Layer Causal Loop"}</h3>
            </div>
            <ol className="cp-dossier-layers">
              {SHENGSHENG_MANIFESTO.causalLayers.map((layer) => (
                <li key={layer.index}>
                  <div className="cp-dossier-layer-eyebrow">
                    <span>{layer.index}</span>
                    <small>{layer.refs}</small>
                  </div>
                  <h4>{layer.title[lang]}</h4>
                  <p>{layer.detail[lang]}</p>
                </li>
              ))}
            </ol>
            <div className="cp-dossier-blocks">
              {SHENGSHENG_MANIFESTO.essencePoints.map((pt) => (
                <article key={pt.title.en} className="cp-dossier-block">
                  <h4>{pt.title[lang]}</h4>
                  <p>{pt.body[lang]}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 02 Master Mind, Heuristic Rules & 7 Capabilities */}
          <section id="ss-mind" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>02</span>
              <h3>{zh ? "总心智、启发式规则层与七项核心能力" : "Master Mind, Heuristic Rules & Seven Capabilities"}</h3>
            </div>
            <p className="cp-dossier-p">{MIND_SECTION.summary[lang]}</p>

            <div className="cp-dossier-callout">
              <h4>{MIND_SECTION.continuityExample.title[lang]}</h4>
              <p>{MIND_SECTION.continuityExample.body[lang]}</p>
              <pre>{MIND_SECTION.continuityExample.snippet[lang]}</pre>
            </div>

            <div className="cp-dossier-table-wrap">
              <table className="cp-dossier-table">
                <thead>
                  <tr>
                    <th>{zh ? "能力" : "Capability"}</th>
                    <th>{zh ? "内核 / 宿主保证" : "Kernel guarantee"}</th>
                    <th>{zh ? "生生自主决定" : "Mind decides"}</th>
                    <th>{zh ? "最先暴露的问题" : "First failure mode"}</th>
                  </tr>
                </thead>
                <tbody>
                  {MIND_SECTION.capabilities.map((cap) => (
                    <tr key={cap.index}>
                      <td className="is-strong">
                        <span className="cp-sys-idx">{cap.index}</span> {cap.name[lang]}
                      </td>
                      <td>{cap.kernelGuarantee[lang]}</td>
                      <td>{cap.mindChoice[lang]}</td>
                      <td className="is-muted">{cap.firstFailure[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 03 Lived Experience, Perception & Difference Engine */}
          <section id="ss-perception" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>03</span>
              <h3>{zh ? "经历、计算感知与「差异发动机」" : "Experience, Computational Perception & Difference Engine"}</h3>
            </div>
            <div className="cp-dossier-blocks">
              {PERCEPTION_BLOCKS.map((blk) => (
                <article key={blk.title.en} className="cp-dossier-block">
                  <h4>{blk.title[lang]}</h4>
                  <p>{blk.body[lang]}</p>
                  {blk.quote && (
                    <blockquote className="cp-dossier-inline-quote">
                      {blk.quote[lang]}
                    </blockquote>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* 04 Freestyle, Dual-Mode & Anti-Sycophancy */}
          <section id="ss-freestyle" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>04</span>
              <h3>{zh ? "信号端之一（Freestyle）、双模态与反谄媚边界" : "Signal Surfaces (Freestyle), Dual Modes & Anti-Sycophancy"}</h3>
            </div>
            <div className="cp-dossier-grid2">
              {FREESTYLE_BLOCKS.map((blk) => (
                <article key={blk.title.en} className="cp-dossier-card">
                  <h4>{blk.title[lang]}</h4>
                  <p>{blk.body[lang]}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 05 Heterogeneous Authors & Creation Pipeline */}
          <section id="ss-authors" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>05</span>
              <h3>{zh ? "异质作者、作品创作管线与世界投影" : "Heterogeneous Authors, Creation Pipeline & World Projection"}</h3>
            </div>
            <div className="cp-dossier-blocks">
              {AUTHORS_PIPELINE_BLOCKS.map((blk) => (
                <article key={blk.title.en} className="cp-dossier-block">
                  <h4>{blk.title[lang]}</h4>
                  <p>{blk.body[lang]}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 06 Mandatory Scenarios, State Isolation & Three Repos */}
          <section id="ss-scenarios" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>06</span>
              <h3>{zh ? "两大必通场景、六类状态隔离与模块边界" : "Two Core Scenarios, State Isolation & Module Boundaries"}</h3>
            </div>
            <div className="cp-dossier-grid2">
              {KEY_SCENARIOS.map((sc) => (
                <article key={sc.id} className="cp-dossier-scenario">
                  <small>{sc.tag[lang]}</small>
                  <h4>{sc.title[lang]}</h4>
                  <p>{sc.flow[lang]}</p>
                  <p className="is-warn">
                    <strong>{zh ? "判定失败：" : "Fails if: "}</strong>
                    {sc.failure[lang]}
                  </p>
                  <p className="is-ctrl">
                    <strong>{zh ? "对照验证：" : "Control test: "}</strong>
                    {sc.control[lang]}
                  </p>
                </article>
              ))}
            </div>

            <h4 className="cp-dossier-subh">{zh ? "六类长期状态与权限隔离" : "Six long-term state boundaries"}</h4>
            <div className="cp-dossier-table-wrap">
              <table className="cp-dossier-table">
                <thead>
                  <tr>
                    <th>{zh ? "状态域" : "State domain"}</th>
                    <th>{zh ? "谁决定与写入" : "Who decides & writes"}</th>
                    <th>{zh ? "隔离与撤权边界" : "Isolation & revocation"}</th>
                  </tr>
                </thead>
                <tbody>
                  {STATE_BOUNDARIES.map((row) => (
                    <tr key={row.domain.en}>
                      <td className="is-strong">{row.domain[lang]}</td>
                      <td>{row.writer[lang]}</td>
                      <td className="is-muted">{row.isolation[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h4 className="cp-dossier-subh">{zh ? "系统三层模块分工" : "Three architectural modules"}</h4>
            <div className="cp-dossier-repos">
              {THREE_REPO_ROLES.map((repo) => (
                <article key={repo.name} className="cp-dossier-card">
                  <div className="cp-dossier-repo-head">
                    <code>{repo.name}</code>
                    <small>{repo.role[lang]}</small>
                  </div>
                  <p>{repo.detail[lang]}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 07 44 Digital-Life Principles & 4 Guardrails */}
          <section id="ss-charter" className="cp-dossier-sec">
            <div className="cp-dossier-sechead cp-dossier-sechead-split">
              <div>
                <span>07</span>
                <h3>{zh ? "44 条数字生命原则与四条工程护栏" : "44 Digital-Life Principles & Four Guardrails"}</h3>
              </div>
              <button type="button" className="cp-chip-btn" onClick={toggleAllGroups}>
                {allExpanded
                  ? (zh ? "收起全部条目" : "Collapse all")
                  : (zh ? "展开全部 44 条" : "Expand all 44")}
              </button>
            </div>
            <p className="cp-dossier-p">
              {zh
                ? "2026 年 12 月 26 日定稿的 44 条原则并非零散清单，而是围绕「自反式内部身体 → 发育式感知对齐 → 环境托管与作品共生」三层因果闭环展开。点击任一组可展开逐条原文。"
                : "Drafted on Dec 26, 2026, these 44 principles form one three-layer causal loop—reflexive internal body, developmental perception, and symbiotic environment stewardship. Expand any group to read all numbered principles."}
            </p>

            <div className="cp-charter-groups">
              {CHARTER_GROUPS.map((group) => {
                const open = Boolean(expandedGroups[group.id]);
                return (
                  <div key={group.id} className="cp-charter-group">
                    <button
                      type="button"
                      className="cp-charter-toggle"
                      aria-expanded={open}
                      onClick={() => toggleGroup(group.id)}
                    >
                      <div>
                        <strong>{group.title[lang]}</strong>
                        <p>{group.summary[lang]}</p>
                      </div>
                      <span aria-hidden="true">{open ? "−" : "+"}</span>
                    </button>
                    {open && (
                      <ol className="cp-charter-items">
                        {group.items.map((item) => (
                          <li key={item.num}>
                            <span className="cp-sys-idx">#{String(item.num).padStart(2, "0")}</span>
                            <span>{item.text[lang]}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                );
              })}
            </div>

            <h4 className="cp-dossier-subh">{zh ? "四条底层工程收敛护栏" : "Four engineering convergence guardrails"}</h4>
            <div className="cp-dossier-grid2">
              {ENGINEERING_GUARDRAILS.map((g) => (
                <article key={g.index} className="cp-dossier-card">
                  <div className="cp-lesson-head">
                    <span className="cp-sys-idx">{g.index}</span>
                    <h4>{g.title[lang]}</h4>
                  </div>
                  <p>{g.detail[lang]}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 08 Live Specimens, Convergence Hops, Honest Audit & Falsification */}
          <section id="ss-reality" className="cp-dossier-sec">
            <div className="cp-dossier-sechead">
              <span>08</span>
              <h3>{zh ? "实机标本、原型演进、当前实账与证伪方案" : "Specimens, Prototype Evolution, Audit & Falsification"}</h3>
            </div>

            <div className="cp-dossier-media">
              <figure>
                <button
                  type="button"
                  className="cp-zoom"
                  ref={zoomButton}
                  aria-label={zh ? "放大图片" : "Enlarge image"}
                  onClick={(event) => setZoomHost(event.currentTarget.closest("dialog"))}
                >
                  <img src={frame.src} alt={frame.alt[lang]} />
                  <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" fill="none" aria-hidden="true">
                    <path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5" />
                  </svg>
                </button>
                <figcaption>
                  <strong>{frame.alt[lang]}</strong> {frame.caption[lang]}
                </figcaption>
              </figure>
              <div className="cp-thumbnails">
                {work.gallery.map((item, i) => (
                  <button type="button" key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
                    <img src={item.src} alt={item.alt[lang]} />
                  </button>
                ))}
              </div>
            </div>

            <section className="cp-ledger" aria-label={zh ? "走到今天：诚实实账" : "Honest ledger"}>
              <h4>{zh ? "走到今天：诚实实账（截至 2027.01）" : "Where it stands: honest ledger (Jan 2027)"}</h4>
              <dl className="cp-ledger-list">
                {FEATURE.honestLedger.map((entry) => (
                  <div key={entry.label.en} className="cp-ledger-item">
                    <dt>
                      <strong>{entry.label[lang]}</strong>
                      <span>{entry.metric[lang]}</span>
                    </dt>
                    <dd>{entry.detail[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="cp-dossier-callout">
              <h4>{FALSIFICATION_TEST.title[lang]}</h4>
              <p>{FALSIFICATION_TEST.body[lang]}</p>
            </div>

            <section className="cp-hops">
              <h4>{zh ? "原型演进：生生在四轮迭代中解决的关键问题（2026.11 — 2027.01）" : "Prototype evolution: key problems resolved across four iterations (Nov 2026 – Jan 2027)"}</h4>
              <ol className="cp-hops-list">
                {CONVERGENCE_HOPS.map((hop) => (
                  <li key={hop.id} className="cp-hop-item">
                    <div className="cp-hop-head">
                      <strong>{hop.name[lang]}</strong>
                      <span>{hop.period[lang]} · {hop.scale[lang]}</span>
                    </div>
                    <p><em>{zh ? "问题：" : "Problem: "}</em>{hop.problem[lang]}</p>
                    <p><em>{zh ? "做了什么：" : "Built: "}</em>{hop.built[lang]}</p>
                    <p className="cp-hop-lesson"><em>{zh ? "教训与推进：" : "Lesson: "}</em>{hop.lesson[lang]}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cp-lessons">
              <h4>{zh ? "多轮原型实验沉淀的七条工程原则" : "Seven engineering principles from prototype trials"}</h4>
              <ol className="cp-lessons-list">
                {SYSTEMIC_LESSONS.map((lesson) => (
                  <li key={lesson.index} className="cp-lesson-item">
                    <div className="cp-lesson-head">
                      <span className="cp-sys-idx" aria-hidden="true">{lesson.index}</span>
                      <strong>{lesson.title[lang]}</strong>
                    </div>
                    <p className="cp-lesson-ev">{lesson.evidence[lang]}</p>
                    <p className="cp-lesson-rule">{lesson.rule[lang]}</p>
                  </li>
                ))}
              </ol>
            </section>

            {incomingLinks.length > 0 && (
              <section className="cp-dossier-related">
                <h4>{zh ? "直接来路" : "Direct lineage"}</h4>
                {incomingLinks.map((edge) => {
                  const peer = getMonumentById(edge.from);
                  return (
                    <button type="button" className="cp-related" key={peer.id} onClick={() => onSelectNode(peer.id)}>
                      <strong>{peer.title[lang]} ↗</strong>
                      <span>{edge.reason[lang]}</span>
                    </button>
                  );
                })}
              </section>
            )}

            <div className="cp-portals">
              {work.portals.map(({ target, label }) => (
                <button
                  type="button"
                  key={target}
                  aria-haspopup="dialog"
                  onClick={() => onCiteArticle(target)}
                >
                  {label[lang]} ↗
                </button>
              ))}
              <button type="button" aria-haspopup="dialog" onClick={onOpenQuotes}>
                {zh ? "浏览 28 条思想原话集 ↗" : "Browse 28 selected quotes ↗"}
              </button>
            </div>
          </section>
        </div>
      </div>

      {zoomHost && (
        <MemoryLightbox
          portalTarget={zoomHost}
          specimens={work.gallery.map((item) => ({ ...item, source: work.period }))}
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          index={index}
          onIndexChange={setIndex}
          onClose={() => {
            setZoomHost(null);
            requestAnimationFrame(() => zoomButton.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </>
  );
}
