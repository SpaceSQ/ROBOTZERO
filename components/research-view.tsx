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
            border: "1.5px solid var(--red)",
            background: "var(--paper-2)",
          }}
        >
          <p style={{ margin: "0 0 6px", color: "var(--red)", fontFamily: "var(--mono)", fontSize: "12px", letterSpacing: "0.16em" }}>
            SILT V2.0 PLANETARY SAFETY ROUTER WHITEPAPER &amp; GLOBAL FRONTIER LABS RFC · 2026-12-22
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "25px" }}>
            {zh
              ? "《智慧空间智能杠杆（SILT v2.0）与物理 AI 行星安全路由器白皮书》暨《地球物理空间安全路由公开倡议书（RFC-S2-PSR-2026）》"
              : "SILT v2.0 & The Physical AI Planetary Safety Router Whitepaper + Global Frontier AI Labs Open RFC (RFC-S2-PSR-2026)"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15px", color: "var(--muted)" }}>
            {zh
              ? "向忠宏（Miles Xiang）主笔：确立“地外深空与特许隔离科研特区归超级智能全速演化、地球生物圈物理空间归人类与开源分布式低阶智能体（A0/A1）主宰”的空间宪政分界。配套面向全球前沿大模型研发与发布机构的零依赖合规参考套件 s2_frontier_physical_router_sdk.py 及 81 单元行星切片 22,680 步原始实测记录：平时态双向互信接纳率 100.0%，隐蔽亚阈值电网共振过载能量衰减 94.44%，行星级多扇区攻击下室内越界 100.0% 清零（2,718→0 次）、过载能量衰减 99.39%、81/81 空间维持恒温宜居。"
              : "Authored by Miles Xiang: establishes Biosphere-Exosphere Habitat Partitioning (deep space & air-gapped enclaves for ASI; Earth's physical biosphere governed by humanity with open-source distributed A0/A1 guardians) and the S2-PSR Safety Router. Ships drop-in Frontier AI Lab Compliance SDK (s2_frontier_physical_router_sdk.py) and 22,680-step raw planetary-slice logs: 100.0% peacetime symbiosis throughput, 94.44% stealth resonance overload attenuation, and 100.0% (2,718→0) room-breach elimination preserving 81/81 habitable rooms."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_CN.pdf" download style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "下载中文白皮书 (CN PDF)" : "ROUTER WHITEPAPER (CN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_EN.pdf" download style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "下载英文白皮书 (EN PDF)" : "ROUTER WHITEPAPER (EN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/RFC-S2-PSR-2026_Earth_Physical_Safety_Routing_CN_EN.md" download>
              {zh ? "全球公开倡议书 (RFC .MD)" : "GLOBAL FRONTIER RFC (.MD)"}
            </a>
            <a href="/papers/S2-JEPA/s2_frontier_physical_router_sdk.py" download>
              {zh ? "前沿大模型合规 SDK (.PY)" : "FRONTIER LAB SDK (.PY)"}
            </a>
            <a href="/papers/S2-JEPA/router_experiment_logs/s2_psr_planetary_81cells_steps.csv" download>
              {zh ? "22,680步原始记录 (.CSV)" : "22,680-STEP RAW LOG (.CSV)"}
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
            SILT V1.1 TECHNICAL ARTICLE &amp; SPATIAL SOVEREIGNTY MANIFESTO (CN / EN) · 2026-12-20
          </p>
          <h2 style={{ margin: "0 0 10px", fontFamily: "var(--serif)", fontSize: "25px" }}>
            {zh
              ? "《智慧空间智能杠杆模型（SILT v1.1）》专业技术文章与《智慧空间主权与智能杠杆宣言》（联合白皮书增刊 v1.1）"
              : "Spatial Intelligence Leverage Model (SILT v1.1) Technical Article & Spatial Sovereignty Manifesto (Joint Whitepaper Addendum v1.1)"}
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: "15px", color: "var(--muted)" }}>
            {zh
              ? "向忠宏（Miles Xiang）撰：正面回应 OpenAI“百万行代码 1000 天审查与消极减速论”，提出“近端千倍弹性白盒级联 + 远端马尔可夫物理边界坍缩漏斗”双区段无界智能杠杆架构，使固定 3~4 层深度的本地主权工具链可无上限治理从千倍到百万倍以上的超级智能。配套公开基于 9.6 m³ 耦合热/气/声/电/运动学微分方程真实运行的 120 幕（7,200 步）软件在环实测代码与全部原始日志：单核 CPU 单幕平均核验 0.1983 ms，66.7:1 极值无损蒸馏，90 幕违规方案 100.0%（90/90）精准拦截。"
              : "By Miles Xiang: counters OpenAI's Dec-14 deceleration thesis via the Dual-Zone Unbounded SILT v1.1 model (Zone I ≤1,000× elastic white-box cascade + Zone II Markov Physical Boundary Collapse funnel governing 10⁶×+ ASI within ≤4 fixed local tiers). Includes an executed and fully archived 120-episode (7,200-step) coupled ODE Software-in-the-Loop verification suite (0.1983 ms/episode CPU verify time, 66.7:1 lossless extrema distillation, 100.0% [90/90] hazard interception, SHA-256 raw logs)."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontFamily: "var(--mono)", fontSize: "13px" }}>
            <a href="/papers/S2-JEPA/SILT_Technical_Article_CN.pdf" download style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "下载专业技术文章 (中文 PDF)" : "TECHNICAL ARTICLE (CN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/SILT_Technical_Article_EN.pdf" download style={{ color: "var(--red)", fontWeight: 700 }}>
              {zh ? "下载专业技术文章 (EN PDF)" : "TECHNICAL ARTICLE (EN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_CN.pdf" download>
              {zh ? "空间主权宣言增刊 (中文 PDF)" : "MANIFESTO v1.1 (CN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_EN.pdf" download>
              {zh ? "空间主权宣言增刊 (EN PDF)" : "MANIFESTO v1.1 (EN PDF)"}
            </a>
            <a href="/papers/S2-JEPA/silt_physical_sil_experiment.py" download>
              {zh ? "120幕物理实测代码 (.PY)" : "SIL EXPERIMENT (.PY)"}
            </a>
            <a href="/papers/S2-JEPA/experiment_logs/silt_sil_120_episodes_summary.csv" download>
              {zh ? "原始逐幕记录 (.CSV)" : "RAW AUDIT LOG (.CSV)"}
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
