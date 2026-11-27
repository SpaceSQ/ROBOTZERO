"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/lang";
import "./spatial-robotics.css";

const COPY = {
  zh: {
    titleA: "零号",
    titleB: " 空间智能与服务机器人",
    sub: "以“感知 + 行动”双核驱动的室内空间 RaaS 平台",
    lead: "传统设备只能“被动报警”，「机器人零号（ROBOTZERO）」自 2015 年创立以来深耕智能健康养老服务机器人领域，将 60G 医疗级毫米波雷达网与具身智能移动机器人深度融合，赋予室内空间“自主决策与具身救援”的物理闭环能力。",
    matrix: "探索核心硬件矩阵",
    opc: "加入 OPC 服务商网络",
    kernel: "↓ 底层内核：S2 AIOS",
    stats: [
      ["2015", "广州总部 + 天津研发运营双基地", false],
      ["120+ 项", "自主知识产权与核心专利", false],
      ["30+ 项", "核心软件著作权", false],
      ["全场景", "非接触式 AI 智慧康养监测闭环", true],
    ],
    shiftTitleA: "从“被动感知”到“",
    shiftTitleB: "主动空间智能",
    shiftTitleC: "”的范式跃迁",
    shiftLead: "传统设备只能“报警”，「零号」赋予空间“自主决策与具身救援”的物理闭环能力",
    painTitle: "传统物联网 / 安防 SaaS 痛点",
    pains: [
      ["1. 缺乏空间大脑，感知手段落后", "高度依赖摄像头（侵犯卧室与卫浴隐私）或穿戴设备（老人易遗忘、产生心理抗拒）。"],
      ["2. 只有数字感知，没有物理行动", "发现险情仅能发送短信或 App 推送，无法对物理世界产生实质性的现场复核与干预。"],
      ["3. 商业模式枯竭", "停留在卖五金硬件的“一锤子买卖”，客户生命周期价值（LTV）极低。"],
    ],
    gainTitle: "「零号」空间智能 RaaS 方案",
    gains: [
      ["1. 雷达大模型：无感隐形的上帝视角", "60G 医疗级雷达网，绝对隐私下穿透被褥提取空间全域生命体征数据（心率/呼吸/体态）。"],
      ["2. 具身智能：物理世界的执行闭环", "隐形沙发化身机甲，跌倒时自主盲导航至事发地 1.5 米安全光环内进行近场复核与救援。"],
      ["3. 机器人即服务 (RaaS) 商业引擎", "以硬件为触角，收取代管空间安全的“订阅费”，与服务商构建高毛利复利生态。"],
    ],
    products: "核心产品矩阵",
    productsLead: "从上帝视角的空间感知，到具身智能的物理行动",
    senseKicker: "SPATIAL PERCEPTION CORE",
    senseTitle: "生命智柱 (60G 雷达)",
    senseAside: " / 生命智树 · 生命智果A",
    sense: [
      ["穿透被褥，无感捕获", "非接触式实时提取心率、呼吸频率与微动体征"],
      ["无摄像头设计", "零光学图像采集，绝对保护卧室与私密空间尊严"],
      ["2.5 米级极限探测距离", "高精度空间波束覆盖，全天候守护静默区"],
    ],
    actKicker: "EMBODIED ACTION CORE",
    actTitle: "零号沙发机器人",
    actAside: " / 康养移动机器人",
    act: [
      ["奶油风家居外观伪装", "日常融入客厅与卧室家居环境，带升降交互托盘，兼具适老化休憩与移动出行"],
      ["1.5 米安全光环响应", "接收雷达跌倒告警后，自动行驶至事发点 1.5 米安全边界"],
      ["双目视觉盲导航近场复核", "自主避障抵近现场，完成生命状态二次复核与应急联动救援"],
    ],
    cap1: "[图 1] 60G 生命智柱全域波束扫描 + 零号沙发机器人 1.5m 安全光环近场复核闭环",
    cap2: "[图 2] ROBOTZERO 线下展会实机矩阵：生命智果A、生命智树、生命智柱、康养服务机器人与零号沙发机器人",
    alt1: "生命智柱与零号沙发机器人1.5米安全光环联动",
    alt2: "机器人零号展会实景与全系硬件矩阵",
    opcTitle: "生态底座：OPC 专属服务商网络",
    opcLead: "用分润绑定千万弱电集成商，构建 RaaS 线下物理闭环",
    steps: [
      ["STEP 01", "5% 标定设计费", "赋能集成商完成室内空间雷达点位标定与动线设计"],
      ["STEP 02", "每年 2 次上门维保", "标准化线下定期巡检、设备校准与固件升级服务"],
      ["STEP 03", "按月分成订阅费", "告别传统五金一锤子买卖，与平台长期共享 RaaS 订阅现金流"],
      ["STEP 04", "物理砸门兜底救援", "极端失联与高危险情下，提供线下物理破门急救兜底响应"],
    ],
    bridge: "▼ UNDERLYING SPATIAL OS & SECURITY KERNEL — POWERED BY S2 AIOS ▼",
    bridgeTitle: "底层技术基座：S2 碳硅共生操作系统 (S2 AIOS) 与 S2RB 彩虹桥",
  },
  en: {
    titleA: "Robotzero",
    titleB: " spatial intelligence and service robots",
    sub: "An indoor RaaS platform driven by sensing and action",
    lead: "Conventional devices can only raise an alarm. Since 2015, Robotzero has built intelligent health and eldercare service robots, joining a 60 GHz medical-grade millimeter-wave radar mesh with embodied mobile robots so an indoor space can decide and physically respond.",
    matrix: "Explore the hardware matrix",
    opc: "Join the OPC network",
    kernel: "↓ Kernel: S2 AIOS",
    stats: [
      ["2015", "Guangzhou headquarters and Tianjin R&D base", false],
      ["120+", "Intellectual property and core patents", false],
      ["30+", "Core software copyrights", false],
      ["Whole scene", "Contact-free AI care monitoring loop", true],
    ],
    shiftTitleA: "From passive sensing to ",
    shiftTitleB: "active spatial intelligence",
    shiftTitleC: "",
    shiftLead: "Conventional devices only alarm. Robotzero gives a space its own decision and a physical response.",
    painTitle: "Limits of conventional IoT and security SaaS",
    pains: [
      ["1. No spatial brain, weak sensing", "Cameras enter bedrooms and bathrooms. Wearables are forgotten or refused."],
      ["2. Digital sensing, no physical action", "An alert is a message or an app push. Nothing on site checks or intervenes."],
      ["3. A spent commercial model", "One hardware sale, then the relationship ends. Lifetime value stays low."],
    ],
    gainTitle: "Robotzero spatial-intelligence RaaS",
    gains: [
      ["1. A radar model, without a camera", "A 60 GHz medical-grade radar mesh reads heart rate, breathing, and posture through bedding."],
      ["2. An embodied closed loop", "The concealed sofa becomes the machine. On a fall it navigates into the 1.5 m safety ring."],
      ["3. Robot as a service", "Hardware is the reach. The subscription is for watching the space, shared with the service network."],
    ],
    products: "Hardware matrix",
    productsLead: "From a room-wide view to a physical response",
    senseKicker: "SPATIAL PERCEPTION CORE",
    senseTitle: "Life Pillar (60 GHz radar)",
    senseAside: " / Life Tree · Life Fruit A",
    sense: [
      ["Through bedding, without contact", "Heart rate, breathing, and small motion, read in real time"],
      ["No camera", "No optical image. Bedrooms and private rooms stay private"],
      ["2.5 m detection reach", "A precise beam covers the quiet zone, day and night"],
    ],
    actKicker: "EMBODIED ACTION CORE",
    actTitle: "Robotzero sofa robot",
    actAside: " / care mobile robot",
    act: [
      ["A cream-toned piece of furniture", "It sits in the living room or bedroom, with a lifting tray for rest and movement"],
      ["A 1.5 m safety ring", "After a radar fall alert, it drives to the 1.5 m boundary"],
      ["Stereo vision and a close check", "It avoids obstacles, approaches, and checks the person again before the emergency link"],
    ],
    cap1: "[1] 60 GHz Life Pillar scan and the sofa robot’s 1.5 m close check",
    cap2: "[2] ROBOTZERO exhibition set: Life Fruit A, Life Tree, Life Pillar, care robot, and sofa robot",
    alt1: "Life Pillar and the sofa robot inside the 1.5 meter safety ring",
    alt2: "Robotzero exhibition hardware on the floor",
    opcTitle: "The OPC service network",
    opcLead: "Share the return with low-voltage integrators and close the physical loop",
    steps: [
      ["STEP 01", "5% layout fee", "Integrators mark radar positions and movement paths"],
      ["STEP 02", "Two site visits a year", "Inspection, calibration, and firmware, on a fixed schedule"],
      ["STEP 03", "A monthly share", "The subscription continues after the hardware is installed"],
      ["STEP 04", "A door, if it comes to that", "When contact is lost and the risk is high, someone goes to the door"],
    ],
    bridge: "▼ UNDERLYING SPATIAL OS & SECURITY KERNEL — POWERED BY S2 AIOS ▼",
    bridgeTitle: "The floor underneath: S2 Carbon–Silicon OS and S2 Rainbow Bridge",
  },
} as const;

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [ready, setReady] = useState(true);
  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setReady(true);
    probe.onerror = () => setReady(false);
    probe.src = src;
  }, [src]);
  return (
    <figure className="rz-figure">
      {ready ? (
        <img src={src} alt={alt} onError={() => setReady(false)} />
      ) : (
        <div className="rz-missing">{src}</div>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function SpatialRoboticsSection() {
  const { lang } = useLang();
  const text = COPY[lang];

  return (
    <div className="rz-raas">
      <section className="rz-hero">
        <div className="rz-glow" />
        <div className="rz-wide">
          <div className="rz-term">
            <p>&gt; INITIATING SPATIAL INTELLIGENCE CORE...</p>
            <p>&gt; LOADING RADAR &amp; EMBODIED AI ENGINE...</p>
            <p className="ok">&gt; SYSTEM ONLINE. STATUS: RAAS PLATFORM ACTIVE.</p>
          </div>
          <h1>
            <span className="rz-orange">{text.titleA}</span>
            {text.titleB}
          </h1>
          <p className="rz-grad">{text.sub}</p>
          <p className="rz-lead">{text.lead}</p>
          <div className="rz-actions">
            <a className="rz-btn solid" href="#product-matrix">
              {text.matrix}
            </a>
            <a className="rz-btn line" href="#opc-network">
              {text.opc}
            </a>
            <a className="rz-btn ghost" href="#s2-aios-section">
              {text.kernel}
            </a>
          </div>
          <div className="rz-stats">
            {text.stats.map(([value, label, green]) => (
              <div key={label}>
                <strong className={green ? "green" : undefined}>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rz-shell">
        <div className="rz-head">
          <h2>
            {text.shiftTitleA}
            <span className="rz-orange">{text.shiftTitleB}</span>
            {text.shiftTitleC}
          </h2>
          <p>{text.shiftLead}</p>
        </div>
        <div className="rz-split">
          <div className="rz-card rz-pain">
            <h3>{text.painTitle}</h3>
            {text.pains.map(([title, body]) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="rz-card rz-gain">
            <h3>{text.gainTitle}</h3>
            {text.gains.map(([title, body]) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rz-shell" id="product-matrix">
        <div className="rz-head">
          <h2>{text.products}</h2>
          <p>{text.productsLead}</p>
        </div>
        <div className="rz-matrix">
          <article className="rz-product sense">
            <div className="rz-kicker">{text.senseKicker}</div>
            <h3>
              {text.senseTitle}
              <span>{text.senseAside}</span>
            </h3>
            <ul>
              {text.sense.map(([title, body]) => (
                <li key={title}>
                  <span>●</span>
                  <span>
                    <strong>{title}</strong>
                  {lang === "en" ? ": " : "："}
                  {body}
                  </span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rz-product act">
            <div className="rz-kicker">{text.actKicker}</div>
            <h3>
              {text.actTitle}
              <span>{text.actAside}</span>
            </h3>
            <ul>
              {text.act.map(([title, body]) => (
                <li key={title}>
                  <span>●</span>
                  <span>
                    <strong>{title}</strong>
                  {lang === "en" ? ": " : "："}
                  {body}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
        <div className="rz-figures">
          <Figure src="/images/raas-radar-sofa-render.jpg" alt={text.alt1} caption={text.cap1} />
          <Figure src="/images/robotzero-expo-2026.jpg" alt={text.alt2} caption={text.cap2} />
        </div>
      </section>

      <section className="rz-shell" id="opc-network">
        <div className="rz-head center">
          <h2>{text.opcTitle}</h2>
          <p>{text.opcLead}</p>
        </div>
        <div className="rz-opc">
          {text.steps.map(([step, title, body], index) => (
            <article className={index === 3 ? "rz-step last" : "rz-step"} key={step}>
              <div className="n">{step}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="rz-bridge" id="s2-aios-section">
        <p>{text.bridge}</p>
        <h2>{text.bridgeTitle}</h2>
      </div>
    </div>
  );
}
