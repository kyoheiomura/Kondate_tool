export const SWALLOW_LEVELS = [
  { value: "normal", label: "普通食" },
  { value: "hitokuchi", label: "一口大" },
  { value: "kizami", label: "きざみ食" },
  { value: "arakizami", label: "粗きざみ食" },
  { value: "soft", label: "ソフト食" },
  { value: "mixer", label: "ミキサー食" },
  { value: "jelly", label: "ゼリー食" },
];

export const CARE_LEVELS = [
  { value: "youshien1", label: "要支援1" },
  { value: "youshien2", label: "要支援2" },
  { value: "youkaigo1", label: "要介護1" },
  { value: "youkaigo2", label: "要介護2" },
  { value: "youkaigo3", label: "要介護3" },
  { value: "youkaigo4", label: "要介護4" },
  { value: "youkaigo5", label: "要介護5" },
];

export const SERVINGS = [
  { value: "1", label: "1人前" },
  { value: "2", label: "2人前" },
  { value: "4", label: "4人前" },
  { value: "6", label: "6人前" },
  { value: "8", label: "8人前" },
  { value: "10", label: "10人前" },
];

export const COOKING_ENVS = [
  { value: "living_ih", label: "リビングのIH調理器" },
  { value: "kitchen", label: "施設キッチン" },
  { value: "simple", label: "簡易調理のみ（電子レンジ等）" },
];

export const RESTRICTIONS = ["塩分制限", "カロリー制限", "たんぱく制限", "カリウム制限", "糖質制限"];

export const DISEASES = ["糖尿病", "腎臓病", "心疾患", "高血圧", "脂質異常症"];

export const INITIAL_FORM_DATA = {
  name: "",
  menuRequest: "",
  swallowLevel: "",
  careLevel: "",
  restrictions: [] as string[],
  diseases: [] as string[],
  allergies: "",
  servings: "",
  cookingEnv: "",
  notes: "",
};
