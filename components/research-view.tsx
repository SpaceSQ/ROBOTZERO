"use client";

import { InquiryForm } from "@/components/inquiry-form";
import { SiteNav } from "@/components/nav";
import { TopBar } from "@/components/top-bar";
import { useLang } from "@/components/lang";
import { COPY } from "@/lib/copy";

export function ResearchView() {
  const { lang } = useLang();
  const text = COPY[lang];
  const zh = lang === "zh";

  return (
    <div className="wrap">
      <TopBar page="research" />
      <main className="page">
        <h1>{text.research}</h1>
        <p className="lead">{text.researchLead}</p>

        <section
          style={{
            margin: "24px 0 20px",
            padding: "22px 24px",
            border: "1px solid var(--line)",
            background: "var(--paper-2)",
          }}
        >
          <p style={{ margin: "0 0 6px", color: "var(--red)", fontFamily: "var(--mono)", fontSize: "12px", letterSpacing: "0.16em" }}>
            EM-SITU AI 2.0 WHITEPAPER (CN / EN) · 2026-12-19
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "25px" }}>
            {zh
              ? "《具境智能（Em-situ AI 2.0）白皮书：泛在空间联接操作系统、具身智能母体底座与 S2-JEPA 时空演化双螺旋》"
              : "Em-situ AI 2.0 Whitepaper: Ubiquitous Spatial OS, Mother-Substrate for Embodied AI & Double Helix with S2-JEPA"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15px", color: "var(--muted)" }}>
            {zh
              ? "向忠宏（Miles Xiang）主笔：严格界定具境智能 2.0（当下态 t=t0 泛在盲导感知、Matter/KNX 智能家居广泛连接、人机交互与 L0 3ms 硬件死锁）与 S2-JEPA（未来态情形一 14要素趋势预测 + 情形二 具身介入下 14要素+家居设施+生命体+具身智能耦合轨迹及交互后果预测）的双螺旋协同，为人形机器人卸载 75%–85% SLAM 算力并提供“环境代劳”。"
              : "Authored by Miles Xiang: demarcates Em-situ AI 2.0 (present-state t=t0 5-layer spatial microkernel OS, S2-HAL 2.0, Matter/KNX smart-home fabric, and L0 3ms failsafe) from S2-JEPA (future-state Regime-I 14D trends & Regime-II embodied-interactive 14D + facility + bio-life + robot trajectory forecasting)—offloading 75%–85% SLAM compute."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/S2-JEPA" style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "进入双螺旋研究专页 (/S2-JEPA) →" : "OPEN RESEARCH PORTAL (/S2-JEPA) →"}
            </a>
            <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_CN.pdf" download>
              {zh ? "下载具境智能 2.0 中文白皮书 (CN PDF)" : "EM-SITU AI 2.0 CN PDF"}
            </a>
            <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_EN.pdf" download>
              {zh ? "下载具境智能 2.0 英文白皮书 (EN PDF)" : "EM-SITU AI 2.0 EN PDF"}
            </a>
          </div>
        </section>

        <section
          style={{
            margin: "0 0 20px",
            padding: "22px 24px",
            border: "1px solid var(--line)",
            background: "var(--paper-2)",
          }}
        >
          <p style={{ margin: "0 0 6px", color: "var(--red)", fontFamily: "var(--mono)", fontSize: "12px", letterSpacing: "0.16em" }}>
            S2-BENCH V1.0 · THREE OPEN PHYSICAL AI SANDBOXES &amp; REGISTRY · 2026-12-19
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "25px" }}>
            {zh
              ? "S2-JEPA 三大标志性开源物理 AI 标准沙盒（4㎡测试实验室 · 20GP AI集装箱 · 36㎡火星基地）"
              : "S2-JEPA Open Physical AI Sandbox Suite (4m² Test Lab · 20ft ISO AI Container · 36m² Mars Base)"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15px", color: "var(--muted)" }}>
            {zh
              ? "单核离线跑完三大沙盒全套测试仅 0.2329 ms；面向全球所有物理 AI / 世界模型 / VLA / RL 团队免费开源开放（遵循 Apache-2.0 协议并在 Robotzero 完成项目信息登记）。"
              : "0.2329 ms full 3-suite offline CPU benchmark; 100% free and open-source worldwide for all Physical AI, World Model, VLA, and RL teams under Apache-2.0 with mandatory Robotzero project registration."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/sandboxes" style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "进入开源沙盒与项目在线登记中心 (/sandboxes) →" : "OPEN SANDBOXES & PROJECT REGISTRY (/sandboxes) →"}
            </a>
            <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_CN.pdf" download>
              SANDBOX SPEC CN PDF
            </a>
            <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_EN.pdf" download>
              SANDBOX SPEC EN PDF
            </a>
            <a href="/papers/S2-JEPA/sandboxes/s2_jepa_sandbox_suite.py" download>
              UNIFIED SDK (.PY)
            </a>
          </div>
        </section>

        <section
          style={{
            margin: "0 0 32px",
            padding: "20px 24px",
            border: "1px solid var(--line)",
            background: "var(--paper-2)",
          }}
        >
          <p style={{ margin: "0 0 6px", color: "var(--red)", fontFamily: "var(--mono)", fontSize: "12px", letterSpacing: "0.16em" }}>
            OPEN-SOURCE GENESIS WHITEPAPER &amp; CORE · 2026-12-17
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "23px" }}>
            {zh
              ? "S2-JEPA 物理 AI 基础模型白皮书（V1.0 奠基版）与第一版开源底座（S2-PAM-Core v1.0）"
              : "S2-JEPA Physical AI Foundation Model Whitepaper (V1.0 Genesis) & Open-Source Core"}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf" download>
              S2-JEPA V1.0 CN PDF
            </a>
            <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf" download>
              S2-JEPA V1.0 EN PDF
            </a>
            <a href="/papers/S2-JEPA/s2_jepa_physical_ai_v1.py" download>
              S2-PAM V1.0 (.PY)
            </a>
          </div>
        </section>

        <InquiryForm lane="research" />
      </main>
      <SiteNav current="/research" />
    </div>
  );
}
