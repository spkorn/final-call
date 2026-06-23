import { useState, type FC } from "react";
import type { SelfData, FamilyMember } from "./types";
import Intro from "./components/Intro";
import SelfForm from "./components/SelfForm";
import FamilyForm from "./components/FamilyForm";
import Result from "./components/Result";

const enum Step { Intro, Self, Family, Result }

const App: FC = () => {
  const [step, setStep]         = useState<Step>(Step.Intro);
  const [selfData, setSelfData] = useState<SelfData | null>(null);
  const [family, setFamily]     = useState<FamilyMember[]>([]);

  function handleSelfNext(data: SelfData) {
    setSelfData(data);
    setStep(Step.Family);
  }

  function handleFamilyNext(members: FamilyMember[]) {
    setFamily(members);
    setStep(Step.Result);
  }

  function handleReset() {
    setSelfData(null);
    setFamily([]);
    setStep(Step.Intro);
  }

  if (step === Step.Intro)  return <Intro onStart={() => setStep(Step.Self)} />;
  if (step === Step.Self)   return <SelfForm onNext={handleSelfNext} />;
  if (step === Step.Family && selfData) return (
    <FamilyForm
      selfData={selfData}
      onNext={handleFamilyNext}
      onBack={() => setStep(Step.Self)}
    />
  );
  if (step === Step.Result && selfData) return (
    <Result selfData={selfData} family={family} onReset={handleReset} />
  );

  return null;
};

export default App;
