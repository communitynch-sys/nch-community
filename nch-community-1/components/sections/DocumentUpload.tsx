import React from "react"
import { Input } from "@/components/common/Input"
import { Label } from "@/components/common/Label"

interface DocumentUploadProps {
  formData: {
    documents: {
      id: File | null
      diploma: File | null
      workCertificate: File | null
      photo: File | null
    }
  }
  setFormData: React.Dispatch<React.SetStateAction<any>>
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ formData, setFormData }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, documentType: string) => {
    const file = event.target.files?.[0] || null
    setFormData((prevData: any) => ({
      ...prevData,
      documents: {
        ...prevData.documents,
        [documentType]: file,
      },
    }))
  }

  return (
    <div>
      <h2>Télécharger des documents</h2>
      <div>
        <Label htmlFor="id">Télécharger une pièce d'identité</Label>
        <Input type="file" id="id" onChange={(e) => handleFileChange(e, "id")} />
      </div>
      <div>
        <Label htmlFor="diploma">Télécharger un diplôme</Label>
        <Input type="file" id="diploma" onChange={(e) => handleFileChange(e, "diploma")} />
      </div>
      <div>
        <Label htmlFor="workCertificate">Télécharger un certificat de travail</Label>
        <Input type="file" id="workCertificate" onChange={(e) => handleFileChange(e, "workCertificate")} />
      </div>
      <div>
        <Label htmlFor="photo">Télécharger une photo</Label>
        <Input type="file" id="photo" onChange={(e) => handleFileChange(e, "photo")} />
      </div>
    </div>
  )
}

export default DocumentUpload