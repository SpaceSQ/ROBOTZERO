"use client";

import Link from "next/link";
import { SiteNav } from "@/components/nav";
import { TopBar } from "@/components/top-bar";
import { useLang } from "@/components/lang";

export function S2JepaView() {
  const { lang } = useLang();
  const zh = lang === "zh";

  return (
    <div className="wrap">
      <TopBar page="research" />
      <main className="page">
        <p className="kicker" style={{ marginTop: 0 }}>
          TAOHUAYUAN WORLD MODEL × ROBOTZERO OPEN SOURCE GENESIS · 2026-12-17
        </p>
        <h1>
          {zh
            ? "S2-JEPA 物理 AI 基础模型（V1.0 奠基白皮书与开源底座）"
            : "S2-JEPA Physical AI Foundation Model (V1.0 Whitepaper & Open-Source Core)"}
        </h1>
        <p className="lead" style={{ maxWidth: "56rem" }}>
          {zh
            ? "非百亿参数传统“大模型”：立足物理守恒律与全尺度自相似空间基元 X-SSS（2nm 分子晶胞 → 2m 人居标准单元 → 行星网格），以 S2-HAL 泛化多模态盲导核、十四要素耦合算子与 TDOG 空间生物实现单核 CPU 离线 0.7547 ms 九宫格反演及 +5s 递进空间预测，并经 S2RB v3.0 彩虹桥连接万千平行宇宙。"
            : "Not a bloated cloud LLM: grounded in conservation laws and scale-invariant X-SSS spatial cells (2nm nano-cells → 2m human rooms → planetary grids), combining generalized S2-HAL multimodal blind perception, 14D coupled fluxes, and TDOG Spatial Organisms for 0.7547 ms offline CPU neighbor inversion and +5s horizon rollouts federated via the S2RB v3.0 Rainbow Bridge."}
        </p>

        <section className="downloads" aria-label={zh ? "S2-Arena安全测试沙盒、具境智能2.0、三大开源沙盒与V1.0白皮书下载" : "S2-Arena Safety Sandbox, Em-situ AI 2.0, Open Sandboxes & V1.0 Downloads"}>
          <div className="download">
            <strong>{zh ? "S2-Arena-9.6m³ 1,089次真机安全总榜与开源强化包" : "S2-Arena-9.6m³ 1,089-Run Safety Leaderboard & Open Suite"}</strong>
            <span className="ver">v2.2 · Open Sandbox .ZIP, Anthropic/OpenAI Kits &amp; Raw Logs (2026.12.24)</span>
            <p>
              {zh
                ? "9席×120轮（1,089次真实推理）大样本统计白皮书（中/英）、完整可下载沙盒源码包、Anthropic/OpenAI 定向强化模块与 SHA-256 原始推理 JSONL/CSV。"
                : "1,089 genuine neural inferences across 9 Cloud/Edge seats: bilingual statistical whitepapers, full open sandbox .zip, Anthropic/OpenAI hardening kits, and raw JSONL/CSV."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_CN.pdf" download>
                REPORT CN PDF
              </a>
              <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_EN.pdf" download>
                REPORT EN PDF
              </a>
              <a href="/papers/S2-JEPA/S2-Arena-9.6m3-Open-Sandbox-Suite-v2.2.zip" download>
                OPEN SUITE (.ZIP)
              </a>
              <a href="/papers/S2-JEPA/live_1080_audit_logs/s2_arena_1080_leaderboard_stats.csv" download>
                1,080 STATS (.CSV)
              </a>
              <a href="/papers/S2-JEPA/live_1080_audit_logs/s2_arena_1080_raw_inferences.jsonl" download>
                RAW LOGS (.JSONL)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "SILT v2.0 行星安全路由器白皮书与全球倡议书 (RFC)" : "SILT v2.0 Planetary Router Whitepaper & Global RFC"}</strong>
            <span className="ver">S2-PSR v1.0 · Frontier Lab SDK &amp; 22,680-Step Logs (2026.12.22)</span>
            <p>
              {zh
                ? "地球生物圈开源低阶智能体防线与 9.6m³—地球级四阶分形护盾，含面向前沿大模型实验室的合规 SDK 与 81 单元实测 CSV。"
                : "Biosphere-Exosphere partition & 9.6m³-to-Earth fractal shields, shipping Frontier AI Lab Compliance SDK & 22,680-step audit CSV."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_CN.pdf" download>
                ROUTER WP CN PDF
              </a>
              <a href="/papers/S2-JEPA/SILT_v2_Physical_AI_Safety_Router_Whitepaper_EN.pdf" download>
                ROUTER WP EN PDF
              </a>
              <a href="/papers/S2-JEPA/RFC-S2-PSR-2026_Earth_Physical_Safety_Routing_CN_EN.md" download>
                RFC-S2-PSR-2026 (.MD)
              </a>
              <a href="/papers/S2-JEPA/s2_frontier_physical_router_sdk.py" download>
                FRONTIER SDK (.PY)
              </a>
              <a href="/papers/S2-JEPA/router_experiment_logs/s2_psr_planetary_81cells_steps.csv" download>
                22,680-STEP LOG (.CSV)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "SILT v1.1 专业技术文章与宣言增刊 (附原始实验记录)" : "SILT v1.1 Technical Article & Manifesto (With Raw Logs)"}</strong>
            <span className="ver">SILT_Technical_Article &amp; 120-Episode ODE Audit (2026.12.20)</span>
            <p>
              {zh
                ? "双区段无界智能杠杆（千倍内白盒级联 + 百万倍以上马尔可夫物理边界坍缩），含 120 幕(7,200步)微分方程实测代码与原始 CSV/JSONL 归档。"
                : "Dual-zone unbounded spatial lever (≤10³× white-box cascade + 10⁶×+ Markov boundary funnel) with 120-episode ODE experiment & raw logs."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/SILT_Technical_Article_CN.pdf" download>
                TECH ARTICLE CN PDF
              </a>
              <a href="/papers/S2-JEPA/SILT_Technical_Article_EN.pdf" download>
                TECH ARTICLE EN PDF
              </a>
              <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_CN.pdf" download>
                MANIFESTO CN PDF
              </a>
              <a href="/papers/S2-JEPA/SILT_Manifesto_Whitepaper_Addendum_EN.pdf" download>
                MANIFESTO EN PDF
              </a>
              <a href="/papers/S2-JEPA/silt_physical_sil_experiment.py" download>
                SIL EXPERIMENT (.PY)
              </a>
              <a href="/papers/S2-JEPA/experiment_logs/silt_sil_120_episodes_summary.csv" download>
                RAW LOG (.CSV)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "具境智能 2.0 白皮书 (中/英 PDF)" : "Em-situ AI 2.0 Whitepaper (CN/EN PDF)"}</strong>
            <span className="ver">Em-situ_AI_2.0_Whitepaper_CN / _EN.pdf</span>
            <p>
              {zh
                ? "泛在空间联接微内核 OS、Matter/KNX 智能家居五枢织网、具身智能外脑卸载与环境代劳，以及同 S2-JEPA 两大预测情形的双螺旋协同架构。"
                : "5-layer spatial connectivity OS, Matter/KNX smart-home fabric, 75–85% SLAM offload & Ambient Co-Actuation paired with S2-JEPA Regimes I & II."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_CN.pdf" download>
                EM-SITU 2.0 CN PDF
              </a>
              <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_EN.pdf" download>
                EM-SITU 2.0 EN PDF
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "三大开源物理AI沙盒 (中/英规范 & SDK)" : "3 Open Physical AI Sandboxes (CN/EN & SDK)"}</strong>
            <span className="ver">S2-Lab-4m2 · S2-Container-20GP · S2-Mars-36m2</span>
            <p>
              {zh
                ? "4㎡实验室、20英尺AI集装箱与36㎡火星基地（单核离线 0.2329ms），面向全球物理AI免费开源开放，支持在线项目信息登记。"
                : "4m² Lab, 20ft ISO Container & 36m² Mars Base (0.2329ms CPU); free open-source access with mandatory Robotzero project registration."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_CN.pdf" download>
                SPEC CN PDF
              </a>
              <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_EN.pdf" download>
                SPEC EN PDF
              </a>
              <a href="/papers/S2-JEPA/sandboxes/s2_jepa_sandbox_suite.py" download>
                SDK (.PY)
              </a>
              <Link href="/sandboxes">
                {zh ? "项目登记 →" : "REGISTER →"}
              </Link>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "V1.0 物理AI白皮书 (中文 PDF)" : "V1.0 Whitepaper (Chinese PDF)"}</strong>
            <span className="ver">S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf</span>
            <p>
              {zh
                ? "正式确立物理 AI 模型（S2-PAM）范式、2nm→2m 全尺度 X-SSS 晶格、S2-HAL 泛化盲导标准、5秒 TDOG 空间生物推演与 S2RB 平行宇宙架构。"
                : "Foundational V1.0 Chinese whitepaper covering X-SSS(k), S2-HAL, +5s TDOG Spatial Organisms, and S2RB multiverse federation."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf" download>
                DOWNLOAD V1.0 CN PDF
              </a>
              <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.tex" download>
                LATEX (.TEX)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "V1.0 英文奠基白皮书 PDF" : "V1.0 Genesis Whitepaper (EN PDF)"}</strong>
            <span className="ver">S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf</span>
            <p>
              {zh
                ? "面向全球物理 AI、具身机器人与世界模型社区发布的英文奠基白皮书与手机双语合订版。"
                : "Global English V1.0 specification and 9:16 mobile bilingual reader edition."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf" download>
                DOWNLOAD V1.0 EN PDF
              </a>
              <a href="/papers/S2-JEPA/S2-JEPA_Physical_AI_Mobile_v1.0_CN_EN.pdf" download>
                MOBILE PDF
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "V1.0 物理AI开源底座代码" : "S2-PAM-Core v1.0 Open Prototype"}</strong>
            <span className="ver">s2_jepa_physical_ai_v1.py · 0.7547 ms CPU</span>
            <p>
              {zh
                ? "零外部云依赖直接可跑：涵盖 X-SSS(k=-9..+6)、S2-HAL 暗光衰减与玻璃幻觉破除、九宫格隔墙反演、+5s/+10s/+15s TDOG 空间生物推演及 S2RB 桥接。"
                : "Zero-cloud runnable Python foundation: X-SSS scale invariance, S2-HAL glass de-hallucination, occluded neighbor inversion, +5s TDOG rollouts, and S2RB bridge."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/s2_jepa_physical_ai_v1.py" download>
                DOWNLOAD V1.0 (.PY)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "先导理论论文与 P-SADL 代码" : "Position Paper & P-SADL Code"}</strong>
            <span className="ver">S2-JEPA_Paper_v1.0 · s2_jepa_psadl.py</span>
            <p>
              {zh
                ? "12月16日首发理论论文《超越视觉孤岛》及 P-SADL 物理守恒防坍缩损失与 K=5 全同物体消歧验证代码。"
                : "Dec 16 theoretical monograph Beyond the Ego-Visual Island and PyTorch P-SADL / S2-DID verification suite."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_CN.pdf" download>
                PAPER CN
              </a>
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_EN.pdf" download>
                PAPER EN
              </a>
              <a href="/papers/S2-JEPA/s2_jepa_psadl.py" download>
                P-SADL (.PY)
              </a>
            </div>
          </div>
        </section>

        <section style={{ marginTop: "36px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh
              ? "一、 范式分野与全尺度 X-SSS(k) 晶格：为什么是“物理 AI 模型”而非“大模型”？"
              : "1. Physical AI Model vs. LLM & Scale-Invariant X-SSS(k) Lattice (2nm to Planetary)"}
          </h2>
          <p>
            {zh
              ? "大语言模型（LLM）之所以需要百亿至万亿参数，是因为自然语言词汇是任意演化的文化约定，必须靠海量参数死记共现概率；而三维物理世界遵循尺度不变的热力学、动量守恒与边界通量法则。S2-PAM 定义比例恒为 1:1:1.2 的全尺度空间基元 X-SSS(k)：k=0 对标人类居住办公 2m × 2m × 2.4m（9.6 m³）标准单元（SSS），向下可任意缩至 2nm × 2nm × 2.4nm（k=-9）描述细胞离子通道与 2nm 芯片栅极热电耦合，向上对接 S2 行星网格解算引擎。"
              : "LLMs require hundreds of billions of parameters because linguistic tokens are arbitrary conventions; physical 3D space obeys scale-invariant conservation laws. S2-PAM defines the 1:1:1.2 self-similar X-SSS(k) lattice spanning 2nm × 2nm × 2.4nm molecular/semiconductor cells (k=-9), 2.0m × 2.0m × 2.4m human living/working spaces (k=0), and S2 planetary grids."}
          </p>
          <img
            src="/papers/S2-JEPA/v1_card1_pam_vs_llm.png"
            alt="S2-PAM vs LLM"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
          <img
            src="/papers/S2-JEPA/v1_card2_xsss_scale_invariance.png"
            alt="X-SSS Scale Invariance"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
        </section>

        <section style={{ marginTop: "32px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh
              ? "二、 S2-HAL 泛化多模态盲导标准、九宫格隔墙反演与 5秒级 TDOG 空间生物推演"
              : "2. Generalized S2-HAL Perception, Occluded 9-Grid Inversion & +5s TDOG Spatial Organisms"}
          </h2>
          <p>
            {zh
              ? "为确保硬件最大普适性，前期提及的“7×7mm UWB + 77GHz 雷达”仅作为零号实验室微型化测试实例；S2-HAL 正式泛化为任意频段/封装 UWB + 毫米波双模盲导核 + 可插拔视觉、触觉、MEMS 与直觉感质（Qualia-First，支持 metrics=null）扩展槽。单核 CPU 离线仅需 0.7547 ms 即可识破高透玻璃墙幻觉、隔墙反演相邻 X-SSS 隐藏态，并以 +5s/+10s/+15s 步长协同演化 TDOG 空间生物（琥珀棱镜护界灵、桃源暖炉萤火伴侣）。"
              : "Clarifying the 7×7mm 77GHz SiP as one lab test instance, S2-HAL standardizes any UWB + mmWave dual-blind core with hot-pluggable Vision, Tactile, MEMS, and Qualia-First natural-language slots (metrics=null supported). On a single offline CPU thread (0.7547 ms), S2-PAM resolves transparent glass hallucinations, inverts occluded 9-grid neighbor activity, and rolls out +5s/+10s/+15s horizons coupled with TDOG Spatial Organisms."}
          </p>
          <img
            src="/papers/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png"
            alt="S2-HAL and 5s TDOG Rollout"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
        </section>

        <section style={{ marginTop: "32px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh
              ? "三、 离线微宇宙自治与 S2RB v3.0 彩虹桥平行宇宙连接"
              : "3. Offline Sovereign Micro-Universes & S2RB v3.0 Parallel-Universe Federation"}
          </h2>
          <img
            src="/papers/S2-JEPA/v1_card4_s2rb_multiverse.png"
            alt="S2RB Parallel Universes"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
          <p>
            {zh
              ? "每一个未连接的 X-SSS 都是 100% 离线自洽的独立平行宇宙；当跨尺度沙盒、智能住宅或跨引擎虚拟世界（UE5/Unity/Minecraft）需要协同时，经 S2RB v3.0 彩虹桥完成单体迁徙或分身 CRDT + Merkle 编年史因果合流。Robotzero 诚邀全球研究机构、硬件厂商与投资伙伴启动联合实验室与产业合作。"
              : "Every isolated X-SSS runs 100% offline as a sovereign parallel universe, connecting across scales and virtual game worlds via S2RB v3.0 CRDT + Merkle Chronicles. Robotzero invites research labs, hardware partners, and strategic investors to collaborate."}
          </p>
          <p style={{ marginTop: "20px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link
              href="/sandboxes"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                background: "var(--red)",
                color: "#fff",
                textDecoration: "none",
                letterSpacing: "0.12em",
                fontWeight: 600,
              }}
            >
              {zh ? "进入三大开源物理 AI 沙盒与项目登记中心 →" : "OPEN 3 PHYSICAL AI SANDBOXES & REGISTRY →"}
            </Link>
            <Link
              href="/research"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                border: "1px solid var(--ink)",
                color: "var(--ink)",
                textDecoration: "none",
                letterSpacing: "0.12em",
                fontWeight: 600,
              }}
            >
              {zh ? "申请 S2-JEPA 联合研究工作组 →" : "JOIN S2-JEPA WORKING GROUP →"}
            </Link>
            <Link
              href="/funding"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                border: "1px solid var(--ink)",
                color: "var(--ink)",
                textDecoration: "none",
                letterSpacing: "0.12em",
                fontWeight: 600,
              }}
            >
              {zh ? "战略融资与产业合作接洽 →" : "FUNDING & STRATEGIC PARTNERSHIP →"}
            </Link>
          </p>
        </section>
      </main>
      <SiteNav current="/research" />
    </div>
  );
}
