import React from "react";

interface ProgressStepsProps {
  currentStep: number;
}

const ProgressSteps: React.FC<ProgressStepsProps> = ({ currentStep }) => {
  const steps = ["Informations de base", "Téléchargement de documents", "Sélection d'offre", "Garantie et paiement"];

  return (
    <div className="progress-steps">
      {steps.map((step, index) => (
        <div key={index} className={`step ${currentStep === index ? "active" : ""}`}>
          {step}
        </div>
      ))}
    </div>
  );
};

export default ProgressSteps;