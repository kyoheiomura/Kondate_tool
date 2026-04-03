"use client";

import { useState } from "react";
import type { FormData, Proposal } from "@/lib/types";
import { INITIAL_FORM_DATA } from "@/lib/constants";
import StepInput from "./StepInput";
import StepProposals from "./StepProposals";
import StepApproved from "./StepApproved";

export default function MenuProposal() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL_FORM_DATA);
  const [approved, setApproved] = useState<Proposal | null>(null);

  return (
    <div className="min-h-screen bg-bg-page text-text-primary">
      {/* ヘッダー */}
      <header className="bg-bg-primary border-b border-border-light px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-400 rounded-md flex items-center justify-center text-lg text-text-on-primary">
            🍽️
          </div>
          <div>
            <div className="font-medium text-lg text-text-primary">献立提案</div>
            <div className="text-xs text-text-secondary">
              AIが最適な献立を提案
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {step > 1 && (
            <div className="flex gap-1">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded transition-all duration-300 ${
                    s <= step ? "bg-primary-400" : "bg-border-default"
                  } ${s === step ? "w-6" : "w-2"}`}
                />
              ))}
            </div>
          )}
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-sm font-medium text-primary-800">
            栄
          </div>
        </div>
      </header>

      {/* コンテンツ */}
      <main className="p-8 max-h-[calc(100vh-70px)] overflow-y-auto">
        {step === 1 && (
          <StepInput
            data={data}
            setData={setData}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <StepProposals
            data={data}
            onBack={() => setStep(1)}
            onApprove={(p) => {
              setApproved(p);
              setStep(3);
            }}
          />
        )}
        {step === 3 && approved && (
          <StepApproved
            proposal={approved}
            data={data}
            onBack={() => setStep(2)}
          />
        )}
      </main>
    </div>
  );
}
