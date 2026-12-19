import type { Metadata } from "next";
import { SandboxesView } from "@/components/sandboxes-view";

export const metadata: Metadata = {
  title: "S2-JEPA 三大开源物理 AI 标准沙盒与项目登记中心 | Robotzero 机器人零号",
  description:
    "面向 S2-JEPA 及全球物理 AI / 世界模型 / 具身智能免费开源开放的三大标志性测试沙盒：4㎡原子测试实验室 (S2-Lab-4m2)、20英尺普柜AI集装箱 (S2-Container-20GP) 与 36㎡火星九宫格基地 (S2-Mars-36m2)，支持在线项目信息登记与 RZ-SBX 凭证签发。",
  alternates: { canonical: "/sandboxes" },
};

export default function SandboxesPage() {
  return <SandboxesView />;
}
