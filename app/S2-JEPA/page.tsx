import type { Metadata } from "next";
import { S2JepaView } from "@/components/s2-jepa-view";

export const metadata: Metadata = {
  title: "S2-JEPA: 十四维空间张量与具境智能联合嵌入世界预测模型",
  description:
    "超越视觉孤岛：S2-JEPA 基于 9.6m³ SSSU、十四维全息空间张量、UWB+77GHz 盲感知、22位 S2-DID 世界线与 P-SADL 物理守恒防坍缩损失的空间世界模型研究论文与参考实现。",
  alternates: { canonical: "/S2-JEPA" },
};

export default function S2JepaPage() {
  return <S2JepaView />;
}
