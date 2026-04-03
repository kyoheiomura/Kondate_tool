"use client";

import type { FormData, Proposal } from "@/lib/types";
import { SWALLOW_LEVELS, CARE_LEVELS } from "@/lib/constants";
import Tag from "./ui/Tag";

interface Props {
  proposal: Proposal;
  data: FormData;
  onBack: () => void;
}

export default function StepApproved({ proposal, data, onBack }: Props) {
  return (
    <div className="max-w-[800px] mx-auto">
      <button
        onClick={onBack}
        className="bg-transparent border-none text-text-secondary text-sm cursor-pointer mb-4 p-0 hover:text-primary-600 transition-colors"
      >
        ← 提案一覧に戻る
      </button>

      <div className="bg-bg-primary rounded-lg shadow-md overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-gradient-to-br from-primary-400 to-primary-600 text-text-on-primary px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-80 font-medium mb-1">
                ✅ 承認済み・手順書
              </div>
              <div className="text-xl font-medium">{proposal.title}</div>
            </div>
            <div className="flex gap-2">
              <button className="px-5 py-2.5 rounded-md bg-white/20 text-text-on-primary border border-white/30 text-sm font-medium cursor-pointer hover:bg-white/30 transition-colors">
                🖨️ 印刷する
              </button>
              <button className="px-5 py-2.5 rounded-md bg-bg-primary text-primary-600 border-none text-sm font-medium cursor-pointer hover:bg-primary-50 transition-colors">
                📅 カレンダーに追加
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          {/* 利用者情報 */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              {
                label: "対象者",
                value: data.name || "利用者様",
                icon: "👤",
              },
              {
                label: "嚥下レベル",
                value:
                  SWALLOW_LEVELS.find((s) => s.value === data.swallowLevel)
                    ?.label || "普通食",
                icon: "🏥",
              },
              {
                label: "要介護度",
                value:
                  CARE_LEVELS.find((c) => c.value === data.careLevel)?.label ||
                  "未設定",
                icon: "📋",
              },
            ].map((info) => (
              <div
                key={info.label}
                className="p-4 bg-primary-50 rounded-md"
              >
                <div className="text-xs text-text-secondary">
                  {info.icon} {info.label}
                </div>
                <div className="text-base font-medium text-text-primary mt-1">
                  {info.value}
                </div>
              </div>
            ))}
          </div>

          {/* 注意事項 */}
          {(proposal.swallowNote || proposal.restrictionNote) && (
            <div className="p-4 bg-caution-50 border border-caution-400 rounded-md mb-6">
              <div className="text-sm font-medium text-caution-600 mb-1">
                ⚠️ 注意事項
              </div>
              {proposal.swallowNote && (
                <div className="text-sm text-caution-800">
                  {proposal.swallowNote}
                </div>
              )}
              {proposal.restrictionNote && (
                <div className="text-sm text-caution-800">
                  {proposal.restrictionNote}
                </div>
              )}
            </div>
          )}

          {/* 準備物チェックリスト */}
          <h3 className="text-lg font-medium mb-3 border-l-4 border-l-primary-400 pl-3">
            準備物チェックリスト
          </h3>
          <div className="mb-6">
            {proposal.ingredients.map((ing, i) => (
              <div
                key={i}
                className="flex items-center px-4 py-3 border-b border-border-light"
              >
                <div className="w-[22px] h-[22px] rounded border border-border-default mr-3.5 shrink-0" />
                <span className="flex-1 text-base">
                  {ing.name}（{ing.amount}）
                </span>
                {ing.note ? (
                  <Tag color="warm">{ing.note}</Tag>
                ) : (
                  <Tag color="primary">在庫あり</Tag>
                )}
              </div>
            ))}
          </div>

          {/* 調理手順 */}
          <h3 className="text-lg font-medium mb-4 border-l-4 border-l-primary-400 pl-3">
            調理手順
          </h3>
          {proposal.steps.map((s) => (
            <div
              key={s.num}
              className="flex items-start gap-3.5 py-4 border-b border-border-light"
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium text-text-on-primary shrink-0 ${
                  s.highlight ? "bg-primary-400" : "bg-sage-400"
                }`}
              >
                {s.num}
              </div>
              <div className="flex-1">
                <div className="text-base font-medium text-text-primary">
                  {s.text}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <span
                    className={`text-sm px-2 py-0.5 rounded-full font-medium ${
                      s.highlight
                        ? "bg-primary-100 text-primary-800"
                        : "bg-sage-100 text-text-secondary"
                    }`}
                  >
                    👤 {s.who}
                  </span>
                  {s.highlight && (
                    <span className="text-sm text-primary-600 font-medium">
                      ★ 利用者様と一緒に
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* 参加ポイントまとめ */}
          <div className="mt-6 p-5 bg-primary-50 rounded-lg border border-primary-200">
            <div className="text-base font-medium text-primary-800 mb-2.5">
              🙋 {data.name || "利用者"}様の参加ポイントまとめ
            </div>
            {proposal.participation.map((pt, i) => (
              <div
                key={i}
                className="text-sm text-primary-800 py-1 flex items-center gap-2"
              >
                <span className="text-primary-600 font-medium">✓</span>
                {pt}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
