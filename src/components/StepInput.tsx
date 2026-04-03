"use client";

import type { FormData } from "@/lib/types";
import {
  SWALLOW_LEVELS,
  CARE_LEVELS,
  COOKING_ENVS,
  RESTRICTIONS,
  DISEASES,
} from "@/lib/constants";
import Input from "./ui/Input";
import Select from "./ui/Select";
import RiskTag from "./ui/RiskTag";
import SectionLabel from "./ui/SectionLabel";

interface Props {
  data: FormData;
  setData: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
}

export default function StepInput({ data, setData, onNext }: Props) {
  const toggle = (key: "restrictions" | "diseases", val: string) => {
    setData((d) => ({
      ...d,
      [key]: d[key].includes(val)
        ? d[key].filter((v) => v !== val)
        : [...d[key], val],
    }));
  };

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
  };

  const canProceed = data.menuRequest.trim() !== "";

  return (
    <div className="max-w-[640px] mx-auto">
      <p className="text-text-secondary text-sm mb-2">
        AIが施設の状況に合わせた最適な献立を提案します。
      </p>

      {/* 利用者情報 */}
      <SectionLabel icon="👤">利用者様の情報</SectionLabel>
      <div>
        <label className="text-sm text-text-secondary mb-2 block">お名前</label>
        <Input
          value={data.name}
          onChange={(v) => update("name", v)}
          placeholder="例：佐藤 花子"
        />
      </div>

      {/* 献立リクエスト */}
      <SectionLabel icon="🍽️">どんな料理を作りますか？</SectionLabel>
      <div>
        <label className="text-sm text-text-secondary mb-2 block">
          作りたい料理やリクエスト
          <span className="text-caution-400"> *</span>
        </label>
        <Input
          value={data.menuRequest}
          onChange={(v) => update("menuRequest", v)}
          placeholder="例：鳥取県の郷土料理、肉じゃが、季節の和食 など"
          textarea
        />
      </div>

      {/* 身体状況 */}
      <SectionLabel icon="🏥">身体状況</SectionLabel>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            嚥下レベル
          </label>
          <Select
            value={data.swallowLevel}
            onChange={(v) => update("swallowLevel", v)}
            options={SWALLOW_LEVELS}
            placeholder="嚥下レベルを選択"
          />
        </div>
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            要介護度
          </label>
          <Select
            value={data.careLevel}
            onChange={(v) => update("careLevel", v)}
            options={CARE_LEVELS}
            placeholder="要介護度を選択"
          />
        </div>
      </div>

      {/* 栄養制限 */}
      <SectionLabel icon="⚠️">栄養制限（テンプレート）</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {RESTRICTIONS.map((r) => (
          <RiskTag
            key={r}
            label={r}
            active={data.restrictions.includes(r)}
            onClick={() => toggle("restrictions", r)}
            type="nutrition"
          />
        ))}
      </div>

      {/* 疾患 */}
      <SectionLabel icon="💊">疾患</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {DISEASES.map((d) => (
          <RiskTag
            key={d}
            label={d}
            active={data.diseases.includes(d)}
            onClick={() => toggle("diseases", d)}
            type="disease"
          />
        ))}
      </div>

      <div className="mt-4">
        <label className="text-sm text-text-secondary mb-2 block">
          アレルギー・禁忌食材
        </label>
        <Input
          value={data.allergies}
          onChange={(v) => update("allergies", v)}
          placeholder="例：甲殻類、そば"
        />
      </div>

      {/* 調理条件 */}
      <SectionLabel icon="🍳">調理条件</SectionLabel>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            提供人数
          </label>
          <Input
            value={data.servings}
            onChange={(v) => update("servings", v)}
            placeholder="例：4"
          />
        </div>
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            調理環境
          </label>
          <Select
            value={data.cookingEnv}
            onChange={(v) => update("cookingEnv", v)}
            options={COOKING_ENVS}
            placeholder="調理環境を選択"
          />
        </div>
      </div>
      <div className="mt-4">
        <label className="text-sm text-text-secondary mb-2 block">
          その他の希望・特記事項
        </label>
        <Input
          value={data.notes}
          onChange={(v) => update("notes", v)}
          placeholder="例：季節感のある料理がいい、利用者が参加しやすい工程を増やしたい"
          textarea
        />
      </div>

      {/* AI提案ボタン */}
      <div className="mt-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg p-6 text-text-on-primary">
        <div className="font-medium text-lg mb-1">🤖 AI献立提案</div>
        <div className="text-base opacity-90 mb-5">
          入力情報をもとに、AIがその方に最適な献立を3つ提案します。
        </div>
        <button
          onClick={canProceed ? onNext : undefined}
          disabled={!canProceed}
          className="w-full py-3 rounded-md text-base font-medium border-none bg-bg-primary text-primary-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-50 transition-colors"
        >
          提案を作成する
        </button>
      </div>
    </div>
  );
}
