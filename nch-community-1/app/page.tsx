"use client"

import React, { useState } from "react"
import { Button } from "@/components/common/Button"
import { BasicInformation } from "@/components/sections/BasicInformation"
import { DocumentUpload } from "@/components/sections/DocumentUpload"
import { OfferSelection } from "@/components/sections/OfferSelection"
import { GuaranteeAndPayment } from "@/components/sections/GuaranteeAndPayment"
import { ProgressSteps } from "@/components/forms/ProgressSteps"
import { FormData } from "@/types/formData"

export default function NCHCommunity() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    wilaya: "",
    diploma: "",
    selectedCountries: [],
    selectedOffer: "",
    paymentMethod: "",
    documents: {
      id: null,
      diploma: null,
      workCertificate: null,
      photo: null,
    },
  })

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div>
      <ProgressSteps currentStep={currentStep} />
      {currentStep === 0 && (
        <BasicInformation formData={formData} setFormData={setFormData} />
      )}
      {currentStep === 1 && (
        <DocumentUpload formData={formData} setFormData={setFormData} />
      )}
      {currentStep === 2 && (
        <OfferSelection formData={formData} setFormData={setFormData} />
      )}
      {currentStep === 3 && (
        <GuaranteeAndPayment formData={formData} setFormData={setFormData} />
      )}
      <div>
        <Button onClick={prevStep} disabled={currentStep === 0}>
          Précédent
        </Button>
        <Button onClick={nextStep} disabled={currentStep === 3}>
          Suivant
        </Button>
      </div>
    </div>
  )
}