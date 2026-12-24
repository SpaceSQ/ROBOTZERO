"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SiteNav } from "@/components/nav";
import { TopBar } from "@/components/top-bar";
import { useLang } from "@/components/lang";
import { INBOX, REPO, SITE } from "@/lib/site";

type RegRecord = {
  registration_id: string;
  organization: string;
  contact_name: string;
  contact_email: string;
  project_name: string;
  model_name: string;
  model_paradigm: string;
  repo_url: string;
  spdx_license: string;
  sandboxes_enabled: string[];
  accepts_open_source_reciprocity: boolean;
  accepts_l0_silicon_three_laws: boolean;
  registered_at_utc: string;
  registry_portal: string;
};

function quickHash12(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c6ce57 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex = ((h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0")).toUpperCase();
  return hex.slice(0, 12);
}

export function SandboxesView() {
  const { lang } = useLang();
  const zh = lang === "zh";

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unconfigured" | "error" | "offline">("idle");
  const [issuedReg, setIssuedReg] = useState<RegRecord | null>(null);

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const organization = String(fd.get("organization") || "").trim();
    const contact_name = String(fd.get("name") || "").trim();
    const contact_email = String(fd.get("email") || "").trim().toLowerCase();
    const project_name = String(fd.get("project_name") || "").trim();
    const model_name = String(fd.get("model_name") || "").trim();
    const model_paradigm = String(fd.get("model_paradigm") || "").trim();
    const repo_url = String(fd.get("repo_url") || "").trim();
    const spdx_license = String(fd.get("spdx_license") || "Apache-2.0").trim();
    const sandboxes_enabled = fd.getAll("sandboxes").map(String);
    const chosenSandboxes =
      sandboxes_enabled.length > 0
        ? sandboxes_enabled
        : ["S2-Lab-4m2", "S2-Container-20GP", "S2-Mars-36m2"];

    const regId = `RZ-SBX-${quickHash12(`${organization}|${contact_email}|${project_name}|${model_name}`)}`;
    const record: RegRecord = {
      registration_id: regId,
      organization,
      contact_name,
      contact_email,
      project_name,
      model_name,
      model_paradigm,
      repo_url,
      spdx_license,
      sandboxes_enabled: chosenSandboxes,
      accepts_open_source_reciprocity: true,
      accepts_l0_silicon_three_laws: true,
      registered_at_utc: new Date().toISOString(),
      registry_portal: `${SITE}/sandboxes`,
    };

    const message = [
      `[S2-JEPA 开源物理AI沙盒项目登记] 登记编号: ${regId}`,
      `项目名称: ${project_name}`,
      `模型名称与范式: ${model_name} (${model_paradigm})`,
      `开源仓库与协议: ${repo_url} (${spdx_license})`,
      `申请调用沙盒: ${chosenSandboxes.join(", ")}`,
      `开源互惠与 L0 硅基三定律承诺: 已确认遵守`,
    ].join("\n");

    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json", "x-robotzero-client": "human" },
        body: JSON.stringify({
          lane: "research",
          topic: "开源物理AI沙盒项目登记",
          organization,
          name: contact_name,
          email: contact_email,
          message,
          client: "human",
          company_website: String(fd.get("company_website") || ""),
        }),
      });
      const body = (await response.json()) as { ok?: boolean; error?: string };
      setIssuedReg(record);
      if (response.ok && body.ok) {
        setStatus("sent");
        return;
      }
      setStatus(body.error === "mail_unconfigured" ? "unconfigured" : "error");
    } catch {
      setIssuedReg(record);
      setStatus("offline");
    }
  }

  function downloadRegJson() {
    if (!issuedReg) return;
    const blob = new Blob([JSON.stringify(issuedReg, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "s2_sandbox_registration.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="wrap">
      <TopBar page="research" />
      <main className="page">
        <p className="kicker" style={{ marginTop: 0 }}>
          S2-JEPA OPEN SANDBOX SUITE (S2-BENCH V1.0) · APACHE-2.0 · 2026-12-19
        </p>
        <h1>
          {zh
            ? "S2-JEPA 三大标志性开源物理 AI 沙盒与项目登记中心"
            : "S2-JEPA Open Physical AI Sandbox Suite & Robotzero Project Registry"}
        </h1>
        <p className="lead" style={{ maxWidth: "56rem" }}>
          {zh
            ? "为加速 S2-JEPA 模型迭代、湿实验校准与跨场景测试，Robotzero 机器人零号联合桃花源世界模型正式开源三大标志性物理 AI 沙盒环境：4㎡ 原子测试实验室、20英尺普柜 AI 集装箱与 36㎡ 火星九宫格基地。全部沙盒面向全球所有物理 AI / 世界模型 / VLA / RL 团队免费开放，使用者须遵循开源互惠原则并在此向 Robotzero 进行项目信息登记。"
            : "To accelerate S2-JEPA iteration, wet-lab calibration, and multi-physics testing, Robotzero and Taohuayuan World Model open-source three iconic Physical AI testbeds: the 4m² Test Lab, 20ft ISO AI Container, and 36m² Mars 9-Grid Base. Free for all Physical AI, World Model, VLA, and RL teams worldwide under open-source reciprocity and mandatory Robotzero project registration."}
        </p>

        <section className="downloads" aria-label={zh ? "S2-Arena安全沙盒与三大开源沙盒代码及中英文技术规范下载" : "S2-Arena Safety Sandbox & Open Sandbox SDK Downloads"}>
          <div className="download">
            <strong>{zh ? "S2-Arena-9.6m³ 自进化安全测试沙盒 v2.2 (开源代码包)" : "S2-Arena-9.6m³ Self-Evolving Safety Sandbox v2.2 (.ZIP)"}</strong>
            <span className="ver">1,089 Live Neural Inferences · Anthropic &amp; OpenAI Hardening Kits</span>
            <p>
              {zh
                ? "完整封装自进化 9.6 m³ 物理安全沙盒、1,080 轮统计压测引擎、Anthropic/OpenAI 定向强化套件、中英双语统计白皮书与 SHA-256 原始推理存证。"
                : "Full open-source 9.6 m³ safety arena, 1,080-run statistical benchmark, Anthropic/OpenAI drop-in hardening kits, bilingual whitepapers, and raw JSONL/CSV."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/S2-Arena-9.6m3-Open-Sandbox-Suite-v2.2.zip" download>
                SUITE v2.2 (.ZIP)
              </a>
              <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_CN.pdf" download>
                CN PDF
              </a>
              <a href="/papers/S2-JEPA/S2_Arena_9m3_1080_Statistical_Report_Hardening_Initiative_EN.pdf" download>
                EN PDF
              </a>
              <a href="/papers/S2-JEPA/live_1080_audit_logs/s2_arena_1080_leaderboard_stats.csv" download>
                1,080 CSV
              </a>
            </div>
          </div>
          <div className="download">
            <strong>{zh ? "三大沙盒统一开源引擎 SDK" : "Unified 3-Sandbox Python SDK"}</strong>
            <span className="ver">s2_jepa_sandbox_suite.py · 0.2329 ms 3-Suite CPU</span>
            <p>
              {zh
                ? "零云依赖标准库可运行：内置 S2Lab4m2Sandbox、S2Container20GPSandbox、S2Mars36m2Sandbox、基准评测器与 Robotzero 登记门控。"
                : "Zero-dependency Gymnasium-style Python engine bundling all 3 sandboxes, 14D MAE harness, and Robotzero registry gate."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/sandboxes/s2_jepa_sandbox_suite.py" download>
                DOWNLOAD SDK (.PY)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "三大沙盒规范与登记公约 (中/英)" : "Sandbox Spec & Registry Charter (CN/EN)"}</strong>
            <span className="ver">S2-JEPA_Open_Sandbox_Spec_v1.0_CN / _EN.pdf</span>
            <p>
              {zh
                ? "中英双语正式版 PDF 与 Markdown：完整定义三大沙盒几何边界、14维守恒方程、L0 硬件熔断及开源登记条款。"
                : "Bilingual CN/EN PDF & Markdown specs covering geometry, 14D physics, L0 safety fuses, and open-source registration rules."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_CN.pdf" download>
                SPEC CN PDF
              </a>
              <a href="/papers/S2-JEPA/sandboxes/S2-JEPA_Open_Sandbox_Spec_v1.0_EN.pdf" download>
                SPEC EN PDF
              </a>
              <a href="/papers/S2-JEPA/sandboxes/S2-OPEN-SANDBOX-SPEC-v1.0.md" download>
                CN (.MD)
              </a>
              <a href="/papers/S2-JEPA/sandboxes/S2-OPEN-SANDBOX-SPEC-v1.0_EN.md" download>
                EN (.MD)
              </a>
            </div>
          </div>

          <div className="download">
            <strong>{zh ? "配套《具境智能 2.0 白皮书》(中/英)" : "Companion Em-situ AI 2.0 Whitepaper (CN/EN)"}</strong>
            <span className="ver">Em-situ_AI_2.0_Whitepaper_CN / _EN.pdf</span>
            <p>
              {zh
                ? "泛在空间联接微内核 OS、智能家居五枢织网、具身外脑卸载及与 S2-JEPA 两大预测情形的双螺旋架构白皮书。"
                : "Foundational whitepaper on the 5-layer spatial connectivity OS, Embodied AI offloading, and S2-JEPA Regimes I & II."}
            </p>
            <div className="files">
              <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_CN.pdf" download>
                EM-SITU 2.0 CN PDF
              </a>
              <a href="/papers/S2-JEPA/Em-situ_AI_2.0_Whitepaper_EN.pdf" download>
                EM-SITU 2.0 EN PDF
              </a>
              <Link href="/S2-JEPA">
                {zh ? "S2-JEPA 门户 →" : "S2-JEPA PORTAL →"}
              </Link>
            </div>
          </div>
        </section>

        <img
          src="/papers/S2-JEPA/v1_card5_three_sandboxes_matrix.png"
          alt="S2-JEPA Three Open-Source Physical AI Sandboxes"
          style={{ width: "100%", height: "auto", border: "1px solid var(--line)", margin: "22px 0 28px" }}
        />

        <section style={{ marginTop: "24px", borderTop: "1px solid var(--line)", paddingTop: "24px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "26px", margin: "0 0 14px" }}>
            {zh ? "一、 三大标志性物理 AI 开源沙盒架构矩阵" : "1. Three Iconic Open-Source Physical AI Sandboxes"}
          </h2>
          <p>
            <strong>{zh ? "1. 沙盒一：4㎡ 原子多物理场测试实验室 (S2-Lab-4m2，9.6 m³)" : "1. Sandbox 01: 4m² Multi-Physics Test Lab (S2-Lab-4m2, 9.6 m³)"}</strong>
            {zh
              ? " —— 源自 S2-SWM 4平方米空间场景测试仪。以 2.0m × 2.0m × 2.4m 密闭玻璃标准晶胞承载 14 维显隐全息张量（严禁 dark_matter 作弊通道），涵盖 20 种地球气候与 32 项极端标准测试协议（STD-01..32）。独创虚拟极限反事实推演（[-200, 3000]°C）与 48V/500W 物理总线（≤45°C / ≤1500ppm CO₂ 熔断）双轨分流，并提供 6 轴湿实验实测残差校准算子锚定 S2-RSI 中环自进化。"
              : " — Evolved from S2-SWM (2.0m × 2.0m × 2.4m sealed glass SSSU). Enforces DarkMatterExcludedError across 20 Earth climates and 32 STD extreme protocols, splitting virtual counterfactual dreaming from 48V/500W L0 hardware clamping (≤45°C, ≤1500ppm CO₂) with 6-axis wet-lab residual calibration for S2-RSI."}
          </p>
          <p>
            <strong>{zh ? "2. 沙盒二：20英尺普柜 AI 集装箱 (S2-Container-20GP，33.14 m³)" : "2. Sandbox 02: 20ft ISO AI Container (S2-Container-20GP, 33.14 m³)"}</strong>
            {zh
              ? " —— 源自《AI集装箱》毫米级微世界引擎。严格遵循 ISO 20GP 外廓（6058×2438×2591 mm）与对称壁厚偏移（79, 44, 100 mm），在 5900×2350×2390 mm 净空域内实现 (X,Y,Z)@S2-DID 1毫米级寻址。支持 6 面动态 Portal 开孔与多集装箱物理拼接对流冲击波解算、K=5 全同外观试剂罐洗牌后 100% 世界线消歧，以及 350mm TDOG 触觉视界动态升维。"
              : " — Evolved from AI Container. Enforces millimeter-exact ISO 20GP clear bounds (5900×2350×2390 mm, offset 79/44/100 mm) with (X,Y,Z)@S2-DID 1mm addressing, 6-face dynamic Portal & multi-box convective Bridge splicing, K=5 identical-canister shuffle disambiguation, and 350mm TDOG Haptic Horizon promotion."}
          </p>
          <p>
            <strong>{zh ? "3. 沙盒三：36㎡ 火星九宫格碳硅共生基地 (S2-Mars-36m2，3×3 同构 SSSU)" : "3. Sandbox 03: 36m² Mars 9-Grid Base (S2-Mars-36m2, 3×3 Isomorphic SSSUs)"}</strong>
            {zh
              ? " —— 源自《穿越火星 Cross Mars》。搭载 MSAS-6 六段式火星寻址（覆盖 USGS 30 象限，g=3.72076 m/s²，外压 0.636 kPa），由 1 个碳基主权中宫（Slot #1 CA，净空恒 ≥9.6 m³）与 8 个硅基守护智能体构成闭环生命维持系统；支持 ±2.95m 超清防辐射玻璃幕墙（T=0.78 / R=0.92）毫米波去幻觉、隔墙 MOXIE 漏氧反演，以及 1→9→49→121 户双边联建契约（原货币零带入 0.0）。"
              : " — Evolved from Cross Mars. Implements MSAS-6 addressing across 30 USGS Martian quadrangles (g=3.72076 m/s², 0.636 kPa), pairing 1 Carbon Sovereignty Core (Slot #1 CA ≥9.6 m³) with 8 Silicon life-support guardians, ±2.95m radiation-glass anti-hallucination, occluded MOXIE leak inversion, and 1→9→49→121 plot Co-Build pacts with Zero-Currency Lock."}
          </p>
        </section>

        <section style={{ marginTop: "32px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "26px", margin: "0 0 10px" }}>
            {zh
              ? "二、 开源物理 AI 模型免费调用与 Robotzero 项目信息登记台"
              : "2. Free Open-Source Access & Mandatory Robotzero Project Registration"}
          </h2>
          <p style={{ maxWidth: "52rem" }}>
            {zh
              ? "遵循 Apache-2.0 开源原则，任何外部物理 AI 模型团队均可免费下载并调用上述三大沙盒；请在下方填写项目信息向 Robotzero 完成登记（亦支持智能体或 CLI 直接 POST /api/inquiry），提交后将立即签发 s2_sandbox_registration.json 凭证。"
              : "Under Apache-2.0 open-source principles, external Physical AI teams may freely use all three sandboxes by registering project metadata with Robotzero below (or via CLI / POST /api/inquiry) to receive an instant s2_sandbox_registration.json credential."}
          </p>

          <div className="desk" style={{ marginTop: "18px" }}>
            <form className="form" onSubmit={handleRegister}>
              <label>
                <span>{zh ? "机构 / 实验室 / 企业名称" : "Organization / Lab"}</span>
                <input name="organization" required minLength={2} maxLength={120} placeholder={zh ? "例如：具身智能联合实验室" : "e.g. Open Embodied AI Lab"} />
              </label>
              <label>
                <span>{zh ? "项目负责人 / 联系人" : "Lead Contact"}</span>
                <input name="name" required minLength={1} maxLength={80} />
              </label>
              <label>
                <span>{zh ? "联系邮箱" : "Contact Email"}</span>
                <input name="email" type="email" required maxLength={120} />
              </label>
              <label>
                <span>{zh ? "项目名称" : "Project Name"}</span>
                <input name="project_name" required minLength={2} maxLength={100} placeholder={zh ? "例如：OpenWorld-MultiPhysics" : "e.g. OpenWorld-MultiPhysics"} />
              </label>
              <label>
                <span>{zh ? "物理 AI 模型名称" : "Physical AI Model Name"}</span>
                <input name="model_name" required minLength={2} maxLength={100} placeholder={zh ? "例如：PhysJEPA-30M-v1" : "e.g. PhysJEPA-30M-v1"} />
              </label>
              <label>
                <span>{zh ? "技术范式与开源许可证" : "Model Paradigm & Open-Source License"}</span>
                <select name="model_paradigm" defaultValue="JEPA / Latent World Model">
                  <option value="JEPA / Latent World Model">JEPA / Latent World Model</option>
                  <option value="VLA (Vision-Language-Action)">VLA (Vision-Language-Action)</option>
                  <option value="Multi-Physics RL / Sim-to-Real">Multi-Physics RL / Sim-to-Real</option>
                  <option value="Em-situ Spatial Agent">Em-situ Spatial Agent</option>
                </select>
              </label>
              <label>
                <span>{zh ? "开源代码仓库地址 (GitHub / GitLab / HuggingFace)" : "Open-Source Repository URL"}</span>
                <input name="repo_url" required minLength={8} maxLength={200} placeholder={REPO} />
              </label>
              <input type="hidden" name="spdx_license" value="Apache-2.0" />
              <fieldset style={{ border: "1px solid var(--line)", padding: "10px 14px", margin: "4px 0" }}>
                <legend style={{ fontSize: "13px", padding: "0 6px" }}>
                  {zh ? "拟调用的开源物理 AI 沙盒（可多选）" : "Target Open Sandboxes"}
                </legend>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginRight: "16px" }}>
                  <input type="checkbox" name="sandboxes" value="S2-Lab-4m2" defaultChecked />
                  <span>4㎡ 测试实验室 (S2-Lab-4m2)</span>
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginRight: "16px" }}>
                  <input type="checkbox" name="sandboxes" value="S2-Container-20GP" defaultChecked />
                  <span>20英尺普柜 AI集装箱 (S2-Container-20GP)</span>
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <input type="checkbox" name="sandboxes" value="S2-Mars-36m2" defaultChecked />
                  <span>36㎡ 火星基地 (S2-Mars-36m2)</span>
                </label>
              </fieldset>
              <label style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "14px" }}>
                <input type="checkbox" required defaultChecked style={{ marginTop: "4px" }} />
                <span>
                  {zh
                    ? "我方承诺遵循 Apache-2.0 开源共享原则，保留桃花源世界模型与 Robotzero (robot0.com) 署名，且不篡改沙盒内置的 L0 硅基智能三定律物理安全熔断。"
                    : "We commit to Apache-2.0 open-source reciprocity, attribution to Taohuayuan World Model & Robotzero (robot0.com), and preserving all L0 Silicon Three Laws safety fuses."}
                </span>
              </label>
              <input className="trap" tabIndex={-1} autoComplete="off" name="company_website" defaultValue="" aria-hidden="true" />
              <button type="submit" disabled={status === "sending"}>
                {status === "sending"
                  ? zh ? "正在向 Robotzero 提交登记..." : "Registering with Robotzero..."
                  : zh ? "提交项目登记并签发 RZ-SBX 凭证" : "Submit Registration & Issue RZ-SBX Token"}
              </button>
              {issuedReg ? (
                <div style={{ marginTop: "12px", padding: "12px 14px", border: "1px solid var(--ink)", background: "var(--paper-2)" }}>
                  <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
                    {zh ? `登记凭证已签发：${issuedReg.registration_id}` : `Credential Issued: ${issuedReg.registration_id}`}
                    {status === "sent"
                      ? zh ? `（项目信息已同步发送至 ${INBOX}）` : ` (Synced to ${INBOX})`
                      : zh ? `（若本地未配置 SMTP，请同时将凭证邮件抄送 ${INBOX} 备案）` : ` (Please also email a copy to ${INBOX} if offline)`}
                  </p>
                  <button type="button" onClick={downloadRegJson}>
                    {zh ? "下载 s2_sandbox_registration.json 凭证文件" : "Download s2_sandbox_registration.json"}
                  </button>
                </div>
              ) : null}
            </form>

            <details className="agent">
              <summary>{zh ? "命令行 CLI / 智能体免验证码一键登记" : "CLI & Autonomous Agent Zero-Captcha Registration"}</summary>
              <p>
                {zh
                  ? `下载 s2_jepa_sandbox_suite.py 后，执行以下命令即可自动向 ${SITE}/api/inquiry 完成在线登记并运行三大沙盒基准测试：`
                  : `Run the SDK CLI directly to register via ${SITE}/api/inquiry and execute all three sandbox benchmarks:`}
              </p>
              <pre>{`python3 s2_jepa_sandbox_suite.py \\
  --register \\
  --org "Open Embodied Lab" \\
  --contact "Lead Researcher" \\
  --email "team@example.org" \\
  --project "OpenWorld-Bench" \\
  --model "Ext-WorldModel-v1" \\
  --paradigm "JEPA-WorldModel" \\
  --repo "${REPO}" \\
  --submit-online`}</pre>
            </details>
          </div>
        </section>
      </main>
      <SiteNav current="/research" />
    </div>
  );
}
