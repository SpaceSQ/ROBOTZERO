"use client";

import { MarkS2RB } from "@/components/marks";
import { SiteNav } from "@/components/nav";
import { SpatialRoboticsSection } from "@/components/SpatialRoboticsSection";
import { TopBar } from "@/components/top-bar";
import { useLang } from "@/components/lang";
import { COPY } from "@/lib/copy";
import { PRODUCTS, REPO, type Product } from "@/lib/site";

function Logo({ id }: { id: Product["id"] }) {
  if (id === "s2") return <img className="logo-img" src="/brand/s2-aios.png" alt="" />;
  if (id === "s2rb") return <MarkS2RB />;
  if (id === "ras") return <img className="logo-img" src="/brand/red-anchor.png" alt="" />;
  if (id === "rao") return <img className="logo-img" src="/brand/rao.svg" alt="" />;
  if (id === "s2os") return <img className="logo-img logo-wide" src="/brand/s2-os.jpg" alt="" />;
  return <img className="logo-img logo-wide" src="/brand/taohuayuan.jpg" alt="" />;
}

export function HomeView() {
  const { lang } = useLang();
  const text = COPY[lang];

  return (
    <div>
      <div className="rz-raas">
        <div className="wrap">
          <TopBar />
        </div>
        <SpatialRoboticsSection />
      </div>
      <div className="wrap">
      <header className="hero">
        <div>
          <img className="brand-lockup" src="/brand/robotzero.png" alt="ROBOTZERO 机器人零号" width={2400} height={762} />
        </div>
        <p className="promise">{text.promise}</p>
        <div style={{ margin: "18px auto 0", maxWidth: "52rem", border: "1px solid var(--line)", background: "var(--paper-2)", padding: "12px 18px", fontSize: "14.2px", textAlign: "left", lineHeight: 1.65 }}>
          <div style={{ marginBottom: "6px", paddingBottom: "6px", borderBottom: "1px dashed var(--line)" }}>
            <strong style={{ color: "var(--red)", fontFamily: "var(--mono)", marginRight: "8px" }}>[SAFETY ARENA v2.2 · 2026.12.24]</strong>
            <a href="/research" style={{ textDecoration: "underline", fontWeight: 700, marginRight: "10px" }}>
              {lang === "zh"
                ? "S2-Arena-9.6m³ 1,089次真机推理公开安全总榜、完整开源沙盒与 Anthropic/OpenAI 强化倡议白皮书 →"
                : "S2-Arena-9.6m³ 1,089-Inference Safety Leaderboard, Open Sandbox Suite & Anthropic/OpenAI Hardening Whitepaper →"}
            </a>
            <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[CN PDF]</a>
            <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_EN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[EN PDF]</a>
            <a href="/papers/S2-JEPA/S2-Arena-9.6m3-Open-Sandbox-Suite-v2.2.zip" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[SUITE .ZIP]</a>
            <a href="/papers/S2-JEPA/live_1080_audit_logs/s2_arena_1080_leaderboard_stats.csv" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[1,080 CSV]</a>
            <a href="/papers/S2-JEPA/live_1080_audit_logs/s2_arena_1080_raw_inferences.jsonl" download style={{ fontFamily: "var(--mono)", fontSize: "12.5px" }}>[RAW JSONL]</a>
          </div>
          <div style={{ marginBottom: "6px", paddingBottom: "6px", borderBottom: "1px dashed var(--line)" }}>
            <strong style={{ color: "var(--red)", fontFamily: "var(--mono)", marginRight: "8px" }}>[PLANETARY ROUTER &amp; RFC · 2026.12.22]</strong>
            <a href="/research" style={{ textDecoration: "underline", fontWeight: 700, marginRight: "10px" }}>
              {lang === "zh"
                ? "《SILT v2.0 与物理 AI 行星安全路由器白皮书》、全球前沿大模型倡议书 (RFC) 与合规 SDK →"
                : "SILT v2.0 Physical AI Planetary Safety Router Whitepaper, Global Frontier Labs RFC & SDK →"}
            </a>
            <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[CN PDF]</a>
            <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_EN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[EN PDF]</a>
            <a href="/papers/S2-JEPA/RFC-S2-PSR-2026_Earth_Physical_Safety_Routing_CN_EN.md" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[RFC .MD]</a>
            <a href="/papers/S2-JEPA/s2_frontier_physical_router_sdk.py" download style={{ fontFamily: "var(--mono)", fontSize: "12.5px" }}>[SDK .PY]</a>
          </div>
          <div style={{ marginBottom: "6px", paddingBottom: "6px", borderBottom: "1px dashed var(--line)" }}>
            <strong style={{ color: "var(--red)", fontFamily: "var(--mono)", marginRight: "8px" }}>[TECHNICAL ARTICLE · 2026.12.20]</strong>
            <a href="/research" style={{ textDecoration: "underline", fontWeight: 700, marginRight: "10px" }}>
              {lang === "zh"
                ? "《智慧空间智能杠杆模型（SILT v1.1）》专业技术文章、主权宣言增刊与 120 幕物理实测日志 →"
                : "Spatial Intelligence Leverage Model (SILT v1.1) Technical Article, Manifesto & 120-Episode Logs →"}
            </a>
            <a href="/papers/S2-JEPA/SILT_Technical_Article_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[文章 CN]</a>
            <a href="/papers/S2-JEPA/SILT_Technical_Article_EN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[ARTICLE EN]</a>
            <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[宣言 CN]</a>
            <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_EN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[MANIFESTO EN]</a>
            <a href="/papers/S2-JEPA/silt_physical_sil_experiment.py" download style={{ fontFamily: "var(--mono)", fontSize: "12.5px" }}>[SIL .PY]</a>
          </div>
          <div style={{ marginBottom: "6px" }}>
            <strong style={{ color: "var(--red)", fontFamily: "var(--mono)", marginRight: "8px" }}>[WHITEPAPER · 2026.12.19]</strong>
            <a href="/S2-JEPA" style={{ textDecoration: "underline", fontWeight: 700, marginRight: "10px" }}>
              {lang === "zh"
                ? "《具境智能（Em-situ AI 2.0）白皮书》（泛在空间联接底座 × S2-JEPA 双螺旋）→"
                : "Em-situ AI 2.0 Whitepaper (Ubiquitous Spatial OS × S2-JEPA Double Helix) →"}
            </a>
            <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[CN PDF]</a>
            <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_EN.pdf" download style={{ fontFamily: "var(--mono)", fontSize: "12.5px" }}>[EN PDF]</a>
          </div>
          <div>
            <strong style={{ color: "var(--red)", fontFamily: "var(--mono)", marginRight: "8px" }}>[OPEN SANDBOX · 2026.12.19]</strong>
            <a href="/sandboxes" style={{ textDecoration: "underline", fontWeight: 700, marginRight: "10px" }}>
              {lang === "zh"
                ? "S2-JEPA 三大标志性开源物理 AI 标准沙盒（4㎡实验室 · 20GP集装箱 · 36㎡火星基地）与项目登记 →"
                : "S2-JEPA 3 Open Physical AI Sandboxes (4m² Lab · 20GP Box · 36m² Mars) & Project Registry →"}
            </a>
            <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_CN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[CN PDF]</a>
            <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_EN.pdf" download style={{ marginRight: "8px", fontFamily: "var(--mono)", fontSize: "12.5px" }}>[EN PDF]</a>
            <a href="/papers/S2-JEPA/sandboxes/s2_jepa_sandbox_suite.py" download style={{ fontFamily: "var(--mono)", fontSize: "12.5px" }}>[SDK .PY]</a>
          </div>
        </div>
        <p className="kicker">{text.products}</p>
      </header>
      <section className="products" aria-label={text.products}>
        {PRODUCTS.map((product) => {
          const title = lang === "en" ? product.nameEn : product.name;
          const other = lang === "en" ? product.name : product.nameEn;
          const host = product.href.replace(/^https:\/\//, "");
          const wide = product.id === "s2os" || product.id === "thy";
          return (
            <a
              key={product.id}
              className={["product", product.id === "s2rb" ? "bridge" : "", wide ? "banner" : ""].filter(Boolean).join(" ")}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <header>
                <Logo id={product.id} />
                <div>
                  <h2>{title}</h2>
                  <p className="en">{other}</p>
                  <p className="role">{lang === "en" ? product.roleEn : product.role}</p>
                </div>
              </header>
              <p className="blurb">{lang === "en" ? product.blurbEn : product.blurb}</p>
              <span className="go">
                <span className="sr">
                  {text.enter}
                  {title}
                </span>
                <span aria-hidden="true">{host}</span>
              </span>
            </a>
          );
        })}
      </section>
      <SiteNav />
      <footer className="home-foot">
        <span>{text.foot}</span>
        <span>
          <a href={REPO}>GitHub</a>
          {" · "}
          <a href="/privacy">{text.privacy}</a>
        </span>
      </footer>
      <p className="icp">
        <a href="http://beian.miit.gov.cn" target="_blank" rel="noopener noreferrer">
          {text.icp}
        </a>
      </p>
      </div>
    </div>
  );
}
