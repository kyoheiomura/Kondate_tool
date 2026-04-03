"use client";

import { useState } from "react";
import type { FormData, Proposal } from "@/lib/types";
import { generateProposals } from "@/lib/generateProposals";
import Tag from "./ui/Tag";
import Button from "./ui/Button";
import Input from "./ui/Input";

interface Props {
  data: FormData;
  onBack: () => void;
  onApprove: (proposal: Proposal) => void;
}

export default function StepProposals({ data, onBack, onApprove }: Props) {
  const [selected, setSelected] = useState(0);
  const proposals = generateProposals(data);
  const p = proposals[selected];

  return (
    <div className="flex gap-6 max-w-[1100px] mx-auto">
      {/* 左サイドバー */}
      <div className="w-[300px] shrink-0">
        <button
          onClick={onBack}
          className="bg-transparent border-none text-text-secondary text-sm cursor-pointer mb-4 p-0 hover:text-primary-600 transition-colors"
        >
          ← 条件を変更する
        </button>
        <h2 className="text-lg font-medium text-text-primary mb-4">
          AIからの3つの提案
        </h2>

        {proposals.map((prop, i) => (
          <div
            key={prop.id}
            onClick={() => setSelected(i)}
            className={`p-5 rounded-md mb-3 cursor-pointer transition-all duration-250 ${
              selected === i
                ? "bg-bg-primary border border-primary-400 shadow-[0_0_0_1px_var(--color-primary-400)]"
                : "bg-bg-secondary border border-transparent hover:border-border-default"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium shrink-0 ${
                  selected === i
                    ? "bg-primary-400 text-text-on-primary"
                    : "bg-sage-200 text-text-secondary"
                }`}
              >
                {i + 1}
              </div>
              <div className="font-medium text-base text-text-primary">
                {prop.title}
              </div>
            </div>
            <p className="text-sm text-text-secondary my-2 ml-[38px] leading-normal">
              {prop.description}
            </p>
            <div className="flex gap-1.5 ml-[38px] flex-wrap">
              {prop.tags.map((t) => (
                <Tag key={t.label} color={t.color}>
                  {t.label}
                </Tag>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-2 p-5 bg-bg-secondary rounded-md border border-border-default">
          <div className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-1.5">
            💬 修正のオーダー
          </div>
          <Input
            value=""
            onChange={() => {}}
            placeholder="「もう少し簡単な工程にして」など"
            textarea
          />
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 min-w-0">
        <div className="bg-bg-primary rounded-lg shadow-md overflow-hidden">
          {/* ヘッダー */}
          <div className="px-6 py-5 border-b border-border-light flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Tag color="info">Draft</Tag>
              <span className="text-lg font-medium text-text-primary">
                献立詳細
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" className="text-lg !px-2.5 !py-1.5">
                🖨️
              </Button>
              <Button variant="ghost" className="text-lg !px-2.5 !py-1.5">
                📋
              </Button>
              <Button variant="success" onClick={() => onApprove(p)}>
                承認・手順書作成
              </Button>
            </div>
          </div>

          {/* 詳細 */}
          <div className="px-6 py-6">
            <h2 className="text-xl font-medium text-text-primary mb-4">
              {p.title}
            </h2>

            {/* メタ情報 */}
            <div className="grid grid-cols-4 gap-px bg-border-light rounded-md overflow-hidden mb-6">
              {[
                { label: "所要時間", value: p.time },
                { label: "難易度", value: p.difficulty },
                { label: "人数", value: `${data.servings || "4"}人前` },
                { label: "対象者", value: data.name || "利用者様" },
              ].map((m) => (
                <div key={m.label} className="bg-bg-secondary p-3">
                  <div className="text-xs text-text-secondary">{m.label}</div>
                  <div className="text-base font-medium text-text-primary mt-0.5">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 栄養情報 */}
            <div className="flex gap-4 mb-6">
              {[
                {
                  label: "カロリー",
                  value: `${p.nutrition.cal}kcal`,
                  borderColor: "border-l-primary-400",
                  textColor: "text-primary-600",
                },
                {
                  label: "塩分",
                  value: `${p.nutrition.salt}g`,
                  borderColor: data.restrictions.includes("塩分制限")
                    ? "border-l-warm-400"
                    : "border-l-primary-400",
                  textColor: data.restrictions.includes("塩分制限")
                    ? "text-warm-600"
                    : "text-primary-600",
                },
                {
                  label: "たんぱく質",
                  value: `${p.nutrition.protein}g`,
                  borderColor: "border-l-primary-400",
                  textColor: "text-primary-600",
                },
              ].map((n) => (
                <div
                  key={n.label}
                  className={`flex-1 p-3 bg-bg-secondary rounded-md border-l-4 ${n.borderColor}`}
                >
                  <div className="text-xs text-text-secondary">{n.label}</div>
                  <div className={`font-number text-2xl font-medium ${n.textColor}`}>
                    {n.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 注意事項 */}
            {(p.swallowNote || p.restrictionNote) && (
              <div className="p-4 bg-warm-50 rounded-md mb-6 text-sm text-warm-800 leading-relaxed">
                {p.swallowNote && <div>{p.swallowNote}</div>}
                {p.restrictionNote && <div>{p.restrictionNote}</div>}
              </div>
            )}

            {/* 材料 */}
            <h3 className="text-lg font-medium text-text-primary mb-3 border-l-4 border-l-primary-400 pl-3">
              材料
            </h3>
            <div className="mb-6">
              {p.ingredients.map((ing, i) => (
                <div
                  key={i}
                  className="flex items-center py-2.5 border-b border-border-light text-base"
                >
                  <span className="flex-1 text-text-primary">{ing.name}</span>
                  <span className="text-text-secondary mr-3">{ing.amount}</span>
                  {ing.note && <Tag color="warm">{ing.note}</Tag>}
                </div>
              ))}
            </div>

            {/* 参加ポイント */}
            <h3 className="text-lg font-medium text-text-primary mb-3 border-l-4 border-l-primary-400 pl-3">
              🙋 利用者様の参加ポイント
            </h3>
            <div className="p-5 bg-primary-50 rounded-md mb-6">
              {p.participation.map((pt, i) => (
                <div
                  key={i}
                  className="text-sm text-primary-800 py-1 flex items-center gap-2"
                >
                  <span>✓</span>
                  {pt}
                </div>
              ))}
            </div>

            {/* 調理手順プレビュー */}
            <h3 className="text-lg font-medium text-text-primary mb-3 border-l-4 border-l-primary-400 pl-3">
              調理手順（プレビュー）
            </h3>
            {p.steps.map((s) => (
              <div
                key={s.num}
                className="flex items-start gap-3 py-3 border-b border-border-light"
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium shrink-0 ${
                    s.highlight
                      ? "bg-primary-100 text-primary-800"
                      : "bg-sage-100 text-text-secondary"
                  }`}
                >
                  {s.num}
                </div>
                <div className="flex-1">
                  <div className="text-base text-text-primary">{s.text}</div>
                  <div className="text-sm text-text-secondary mt-0.5">
                    担当：{s.who}
                  </div>
                </div>
                {s.highlight && <Tag color="primary">利用者参加</Tag>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
