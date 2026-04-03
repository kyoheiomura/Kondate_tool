import type { FormData, Proposal } from "./types";

export function generateProposals(data: FormData): Proposal[] {
  const careLevelNum = data.careLevel
    ? parseInt(data.careLevel.replace(/[^0-9]/g, "")) || 1
    : 2;
  const isHighCare = careLevelNum >= 4;
  const isMidCare = careLevelNum >= 2 && careLevelNum <= 3;

  const getParticipation = () => {
    if (isHighCare)
      return [
        "完成した料理の香りを楽しむ",
        "味見をして感想を伝える",
        "盛り付けの色合いを見て思い出を語る",
      ];
    if (isMidCare)
      return [
        "具材を混ぜる",
        "味見係として味を確認する",
        "盛り付けを手伝う",
      ];
    return [
      "野菜を切る（職員が補助）",
      "炒める・煮る工程を担当",
      "盛り付けと配膳",
    ];
  };

  const swallowNote =
    data.swallowLevel === "kizami"
      ? "※ 全ての具材は1cm角以下のきざみ対応"
      : data.swallowLevel === "soft"
        ? "※ ソフト食対応：具材は十分に軟らかく煮込み"
        : data.swallowLevel === "mixer"
          ? "※ ミキサー対応：完成後にミキサーにかけ、とろみ剤で調整"
          : "";

  const restrictionNote =
    data.restrictions.length > 0
      ? `※ ${data.restrictions.join("・")}に配慮したレシピ`
      : "";

  return [
    {
      id: 1,
      title: "心温まるけんちん汁",
      subtitle: "思い出の味を再現",
      description: `${data.name || "利用者"}様のリクエストに合わせた家庭の味を再現。根菜たっぷりの身体が温まる一品です。`,
      tags: [
        { label: "郷土料理", color: "primary" },
        { label: "思い出ベース", color: "info" },
      ],
      time: "45分",
      difficulty: "★★☆",
      nutrition: { cal: 180, salt: 1.8, protein: 8.2 },
      ingredients: [
        { name: "大根", amount: "1/3本" },
        { name: "にんじん", amount: "1本" },
        { name: "里芋", amount: "4個" },
        { name: "ごぼう", amount: "1/2本" },
        { name: "こんにゃく", amount: "1枚" },
        { name: "木綿豆腐", amount: "1丁" },
        { name: "だし汁", amount: "800ml" },
        { name: "減塩味噌", amount: "大さじ2", note: "塩分配慮" },
        { name: "ごま油", amount: "大さじ1" },
      ],
      steps: [
        { num: 1, text: "大根・にんじんは一口大に切る。里芋は皮を剥いて半分に。", who: "職員" },
        { num: 2, text: "ごぼうはささがきにし、水にさらす。", who: "職員" },
        { num: 3, text: "鍋にごま油を熱し、野菜を炒める。", who: isHighCare ? "職員" : "利用者＋職員" },
        { num: 4, text: "だし汁を加え、中火で20分煮る。", who: "職員" },
        { num: 5, text: "豆腐を手で崩して加える。", who: "利用者", highlight: true },
        { num: 6, text: "味噌を溶き入れ、味を調える。", who: "職員" },
        { num: 7, text: "味見をして「もう少し味噌を足す？」と確認。", who: "利用者", highlight: true },
      ],
      participation: getParticipation(),
      swallowNote,
      restrictionNote,
    },
    {
      id: 2,
      title: "季節の炊き込みご飯",
      subtitle: "旬の食材で四季を感じる",
      description: `旬の食材を使った炊き込みご飯。みんなで食べると格別です。`,
      tags: [
        { label: "季節感", color: "warm" },
        { label: "好みベース", color: "info" },
      ],
      time: "60分",
      difficulty: "★☆☆",
      nutrition: { cal: 320, salt: 1.5, protein: 10.5 },
      ingredients: [
        { name: "米", amount: "3合" },
        { name: "鶏もも肉", amount: "150g" },
        { name: "しめじ", amount: "1パック" },
        { name: "にんじん", amount: "1/2本" },
        { name: "油揚げ", amount: "1枚" },
        { name: "減塩醤油", amount: "大さじ2", note: "塩分配慮" },
        { name: "みりん", amount: "大さじ1" },
        { name: "だし汁", amount: "適量" },
      ],
      steps: [
        { num: 1, text: "米を研いで30分浸水させる。", who: "職員" },
        { num: 2, text: "鶏肉、にんじん、油揚げを小さく切る。", who: "職員" },
        { num: 3, text: "しめじを小房に分ける。", who: "利用者", highlight: true },
        { num: 4, text: "炊飯器に米、調味料、具材を入れて炊く。", who: "職員" },
        { num: 5, text: "炊き上がったらしゃもじで混ぜる。", who: "利用者＋職員", highlight: true },
        { num: 6, text: "器に盛り付け、三つ葉を添える。", who: "利用者", highlight: true },
      ],
      participation: getParticipation(),
      swallowNote,
      restrictionNote,
    },
    {
      id: 3,
      title: "手作りおやき",
      subtitle: "懐かしさ溢れる手作りの味",
      description: "信州地方で親しまれるおやきをアレンジ。生地をこねる工程は、手指のリハビリにもなります。",
      tags: [
        { label: "リハビリ効果", color: "sage" },
        { label: "連想ベース", color: "primary" },
      ],
      time: "50分",
      difficulty: "★★☆",
      nutrition: { cal: 220, salt: 1.2, protein: 6.8 },
      ingredients: [
        { name: "薄力粉", amount: "200g" },
        { name: "強力粉", amount: "100g" },
        { name: "ぬるま湯", amount: "180ml" },
        { name: "野沢菜", amount: "150g" },
        { name: "味噌", amount: "小さじ2" },
        { name: "ごま油", amount: "大さじ1" },
      ],
      steps: [
        { num: 1, text: "粉類をボウルに入れ、ぬるま湯を少しずつ加える。", who: "職員" },
        { num: 2, text: "生地をこねてまとめる。", who: "利用者", highlight: true },
        { num: 3, text: "野沢菜を細かく刻み、味噌と和えて餡を作る。", who: "職員" },
        { num: 4, text: "生地を丸く伸ばし、餡を包む。", who: "利用者＋職員", highlight: true },
        { num: 5, text: "フライパンで両面をこんがり焼く。", who: "職員" },
        { num: 6, text: "焼き上がりを確認し、お皿に盛り付ける。", who: "利用者", highlight: true },
      ],
      participation: getParticipation(),
      swallowNote,
      restrictionNote,
    },
  ];
}
