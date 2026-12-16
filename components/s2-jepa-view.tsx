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
          TAOHUAYUAN WORLD MODEL × ROBOTZERO JOINT RESEARCH · 2026-12-16
        </p>
        <h1>
          {zh
            ? "超越视觉孤岛：S2-JEPA 联合嵌入空间世界预测模型"
            : "Beyond the Ego-Visual Island: S2-JEPA Spatial World Model"}
        </h1>
        <p className="lead" style={{ maxWidth: "56rem" }}>
          {zh
            ? "基于 9.6 m³ 智慧空间标准单元（SSSU）、十四维全息空间张量、UWB + 77GHz 毫米波双模盲感知、22 位 S2-DID 连续世界线身份与 P-SADL 物理守恒防坍缩损失的非视觉具境世界模型体系。"
            : "A joint-embedding spatial world model grounded in isomorphic 9.6 m³ SSSU finite-volume cells, 14D holistic spatial tensors, UWB + 77GHz FMCW blind sensing, 22-character S2-DID worldlines, and P-SADL thermodynamic conservation regularization."}
        </p>

        <section className="downloads" aria-label={zh ? "论文与开源代码下载" : "Paper & Code Downloads"}>
          <div className="download">
            <strong>{zh ? "中文学术论文 PDF" : "Chinese Academic Paper (PDF)"}</strong>
            <span className="ver">S2-JEPA_Paper_v1.0_CN.pdf · A4 Vector Edition</span>
            <p>
              {zh
                ? "完整五页学术排版，涵盖第一性原理诊断、14维张量形式化、P-SADL守恒损失、三级具境解耦与三大可证伪猜想。"
                : "Full Chinese academic monograph with vector equations, architecture diagrams, and three falsifiable conjectures."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_CN.pdf" download>
                DOWNLOAD PDF
              </a>
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_CN.tex" download>
                LATEX (.TEX)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "英文预印本论文 PDF" : "English Research Preprint (PDF)"}</strong>
            <span className="ver">S2-JEPA_Paper_v1.0_EN.pdf · arXiv Style</span>
            <p>
              {zh
                ? "面向国际机器学习与机器人学界发布的英文版技术论文，含跨学科五大赛道研究指南。"
                : "Full English research paper formalizing Ego-Visual degeneracies, P-SADL, S2-RSI, and five cross-domain tracks."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_EN.pdf" download>
                DOWNLOAD PDF
              </a>
              <a href="/papers/S2-JEPA/S2-JEPA_Paper_v1.0_EN.tex" download>
                LATEX (.TEX)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "手机竖屏双语阅读版 PDF" : "Mobile 9:16 Bilingual Reader"}</strong>
            <span className="ver">S2-JEPA_Mobile_v1.0_CN_EN.pdf · 10 Pages</span>
            <p>
              {zh
                ? "专为手机屏幕与社群分享定制的窄边距大字号中英双语合订本，无需双指缩放即可清晰阅读全部公式。"
                : "Narrow-margin large-type bilingual edition engineered for mobile screens and instant messaging."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-JEPA_Mobile_v1.0_CN_EN.pdf" download>
                DOWNLOAD MOBILE PDF
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "P-SADL 与 S2-DID 参考实现" : "P-SADL & S2-DID Reference Code"}</strong>
            <span className="ver">s2_jepa_psadl.py · PyTorch &amp; Stdlib</span>
            <p>
              {zh
                ? "含 14D SSSU 编码器、14×14 热力学耦合矩阵、P-SADL 损失及 K=5 全同物体遮挡消歧实测（准确率 20% → 100%）。"
                : "Runnable implementation of 14D SSSU encoding, P-SADL loss, Em-situ INTACT head, and K=5 identical-cup verification."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/s2_jepa_psadl.py" download>
                DOWNLOAD PYTHON (.PY)
              </a>
            </div>
          </div>
        </section>

        <section style={{ marginTop: "36px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh ? "一、 第一性原理诊断：为何纯视觉“解决”不了真实物理世界的 JEPA？" : "1. First-Principles Diagnosis: Why Camera-Only JEPA Hits a Wall"}
          </h2>
          <p>
            {zh
              ? "2026 年末，尽管供给侧防坍缩（SADL）与毫秒级免搜索映射（INTACT，2.9–5.5 ms）解决了单步桌面反射效率，第三方在 40 项复杂多步任务上的复现成功率仍仅为 16.7%，且面对多个外观相同物体时因表征简并跌至 0%。根源在于二维光学投影对温度梯度、O2/CO2 分压、VOC 气味、摩擦阻尼及能耗完全失明，且在卧室、卫浴与康养院等隐私禁区无法部署摄像头。"
              : "Despite late-2026 progress in supply-side variance regularization (SADL) and search-free System-0 reflexes (INTACT, 2.9–5.5 ms), multi-step reproductions remain near 16.7% across 40 tasks and drop to 0% on multi-identical-object tasks. 2D RGB projection is blind to thermal gradients, gas partial pressures, VOCs, friction, and power draw—and is strictly prohibited in private bedrooms and eldercare wards."}
          </p>
          <img
            src="/papers/S2-JEPA/card1_diagnosis_inflection.png"
            alt="S2-JEPA Diagnosis"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
        </section>

        <section style={{ marginTop: "32px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh ? "二、 十四维空间张量、P-SADL 守恒损失与三级具境空间大脑" : "2. 14D Spatial Tensors, P-SADL Conservation, and Em-situ Decoupling"}
          </h2>
          <p>
            {zh
              ? "S2-JEPA 将建筑空间离散化为 2.0m × 2.0m × 2.4m（9.6 m³）同构 SSSU 网格，以 7×7 mm UWB + 77GHz 毫米波雷达盲感知底座与 22 位无连字符 S2-DID 锁定连续时空世界线（在 K=5 全同白杯遮挡实测中将区分准确率从 20% 拉升至 100%）。算力沿空间解耦为 System 2（2.4m 机器人基地：LLM + 硅基三定律 L0 物理死锁）、System 1（SpaceSQ 图预测器与共享空间总线）与 System 0（ROBOTZERO 康养终端、雪纳瑞创客家具底座与零 SLAM 外来人形机器人 2–5 ms 反射），并与 TDOG 欺骗性物理学（触觉视界剔除）构成严格感知-生成对偶。"
              : "S2-JEPA discretizes space into 2.0m × 2.0m × 2.4m (9.6 m³) SSSUs, locking entity worldlines via 7×7 mm UWB + 77GHz FMCW radar and 22-character S2-DID tokens (boosting K=5 identical-object disambiguation from 20% to 100%). Compute decouples across System 2 (2.4m Robot Base with L0 Silicon Three Laws deadlock), System 1 (SpaceSQ Graph-JEPA + Shared Spatial Bus), and System 0 (2–5 ms Em-situ INTACT reflexes on ROBOTZERO eldercare units, Schnauzer maker bases, and zero-SLAM guest humanoids)."}
          </p>
          <img
            src="/papers/S2-JEPA/card2_emsitu_3tier_arch.png"
            alt="S2-JEPA Em-situ 3-Tier Architecture"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
          <img
            src="/papers/S2-JEPA/card3_psadl_tdog_duality.png"
            alt="S2-JEPA P-SADL Equations"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
        </section>

        <section style={{ marginTop: "32px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", margin: "0 0 14px" }}>
            {zh ? "三、 三大可证伪理论猜想、S2-RSI 自进化与五大跨界新赛道" : "3. Three Falsifiable Conjectures, S2-RSI & Five Research Tracks"}
          </h2>
          <img
            src="/papers/S2-JEPA/card4_paradigm_conjectures.png"
            alt="S2-JEPA Conjectures and LLM Comparison"
            style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "16px 0" }}
          />
          <p>
            {zh
              ? "围绕供给物理完备性猜想、潜测度-自由能同构猜想及同构 SSSU 物理微扰锚定 S2-RSI 收敛猜想，Robotzero 机器人零号诚邀全球大模型实验室、机器人团队与安全机构通过研究合作通道共建 Taohuayuan-Bench 基准测试集与联合工作组。"
              : "Centered on Physical Completeness of Supply, Latent Metric–Free Energy Isomorphism, and SSSU-Grounded S2-RSI Convergence, Robotzero invites AI model labs, robotics teams, and safety institutes to co-develop Taohuayuan-Bench via our Joint Research channel."}
          </p>
          <p style={{ marginTop: "20px" }}>
            <Link
              href="/research"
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
              {zh ? "申请 S2-JEPA 联合研究工作组 →" : "JOIN S2-JEPA WORKING GROUP →"}
            </Link>
          </p>
        </section>
      </main>
      <SiteNav current="/research" />
    </div>
  );
}
