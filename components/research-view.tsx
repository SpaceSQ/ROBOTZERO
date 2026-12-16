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
            FLAGSHIP PAPER &amp; OPEN CODE · 2026-12-16
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "26px" }}>
            {lang === "zh"
              ? "超越视觉孤岛：S2-JEPA——基于十四维空间张量与具境智能的联合嵌入世界预测模型"
              : "Beyond the Ego-Visual Island: S2-JEPA 14D Spatial Tensor & Em-situ World Model"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15.5px", color: "var(--muted)" }}>
            {lang === "zh"
              ? "桃花源世界模型 × Robotzero 联合发布：9.6 m³ SSSU 空间离散化、UWB+77GHz 盲感知、22位 S2-DID 全同物体正交消歧（20%→100%）、P-SADL 物理守恒损失与五大跨学科赛道。"
              : "Joint release by Taohuayuan World Model & Robotzero: 9.6 m³ SSSU cells, 14D tensors, UWB+77GHz blind sensing + 22-char S2-DID (100% identical-object disambiguation), and P-SADL conservation loss."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/S2-JEPA" style={{ color: "var(--red)", fontWeight: 700 }}>
              {lang === "zh" ? "阅读在线双语论文 (/S2-JEPA) →" : "READ ONLINE PAPER (/S2-JEPA) →"}
            </a>
            <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_CN.pdf" download>
              CN PDF
            </a>
            <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_EN.pdf" download>
              EN PDF
            </a>
            <a href="/papers/S2-JEPA/s2_jepa_psadl.py" download>
              P-SADL (.PY)
            </a>
          </div>
        </section>

        <InquiryForm lane="research" />
      </main>
      <SiteNav current="/research" />
    </div>
  );
}
