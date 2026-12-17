"use client";

import { InquiryForm } from "@/components/inquiry-form";
import { SiteNav } from "@/components/nav";
import { TopBar } from "@/components/top-bar";
import { useLang } from "@/components/lang";
import { COPY } from "@/lib/copy";

export function ResearchView() {
  const { lang } = useLang();
  const text = COPY[lang];

  return (
    <div className="wrap">
      <TopBar page="research" />
      <main className="page">
        <h1>{text.research}</h1>
        <p className="lead">{text.researchLead}</p>

        <section
          style={{
            margin: "24px 0 32px",
            padding: "22px 24px",
            border: "1px solid var(--line)",
            background: "var(--paper-2)",
          }}
        >
          <p style={{ margin: "0 0 6px", color: "var(--red)", fontFamily: "var(--mono)", fontSize: "12px", letterSpacing: "0.16em" }}>
            OPEN-SOURCE GENESIS WHITEPAPER &amp; CORE · 2026-12-17
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "26px" }}>
            {lang === "zh"
              ? "S2-JEPA 物理 AI 基础模型白皮书（V1.0 奠基版）与第一版开源底座（S2-PAM-Core v1.0）"
              : "S2-JEPA Physical AI Foundation Model Whitepaper (V1.0 Genesis) & Open-Source Core"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15.5px", color: "var(--muted)" }}>
            {lang === "zh"
              ? "继跻身全球 JEPA 方向两大焦点突破后正式开源：全尺度 X-SSS 晶格（2nm→2m→行星）、S2-HAL 泛化多模态盲导感知、单核 CPU 离线 0.7547 ms 九宫格隔墙反演 + 5秒级 TDOG 空间生物推演，以及 S2RB 彩虹桥平行宇宙联邦。"
              : "Following top-2 global JEPA recognition: scale-invariant X-SSS cells (2nm to 2m to planetary), generalized S2-HAL multimodal blind sensing, 0.7547 ms offline CPU neighbor inversion & +5s TDOG Spatial Organism rollouts, federated via S2RB v3.0."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/S2-JEPA" style={{ color: "var(--red)", fontWeight: 700 }}>
              {lang === "zh" ? "进入 V1.0 物理AI模型门户 (/S2-JEPA) →" : "OPEN V1.0 PORTAL (/S2-JEPA) →"}
            </a>
            <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf" download>
              V1.0 CN PDF
            </a>
            <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf" download>
              V1.0 EN PDF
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
