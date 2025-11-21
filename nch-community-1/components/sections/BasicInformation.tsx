import React from "react"
import { Input } from "@/components/common/Input"
import { Label } from "@/components/common/Label"

interface BasicInformationProps {
  formData: {
    firstName: string
    lastName: string
    phone: string
    email: string
    wilaya: string
  }
  setFormData: React.Dispatch<React.SetStateAction<any>>
}

const BasicInformation: React.FC<BasicInformationProps> = ({ formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  return (
    <div>
      <h2>Informations de base</h2>
      <div>
        <Label htmlFor="firstName">Prénom</Label>
        <Input
          id="firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>
      <div>
        <Label htmlFor="lastName">Nom de famille</Label>
        <Input
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>
      <div>
        <Label htmlFor="phone">Téléphone</Label>
        <Input
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <Label htmlFor="wilaya">Wilaya</Label>
        <Input
          id="wilaya"
          name="wilaya"
          value={formData.wilaya}
          onChange={handleChange}
        />
      </div>
    </div>
  )
}

export default BasicInformation