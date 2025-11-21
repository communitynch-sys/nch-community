import React from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { Label } from "@/components/common/Label"

interface GuaranteeAndPaymentProps {
  formData: {
    paymentMethod: string;
    documents: {
      id: File | null;
      diploma: File | null;
      workCertificate: File | null;
      photo: File | null;
    };
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const GuaranteeAndPayment: React.FC<GuaranteeAndPaymentProps> = ({ formData, setFormData }) => {
  const handlePaymentMethodChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, paymentMethod: event.target.value });
  };

  return (
    <div>
      <h2>Guarantee and Payment</h2>
      <div>
        <Label htmlFor="paymentMethod">Payment Method</Label>
        <Input
          type="text"
          id="paymentMethod"
          value={formData.paymentMethod}
          onChange={handlePaymentMethodChange}
        />
      </div>
      <div>
        <h3>Upload Documents</h3>
        <Label htmlFor="id">ID Document</Label>
        <Input
          type="file"
          id="id"
          onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, id: e.target.files?.[0] || null } })}
        />
        <Label htmlFor="diploma">Diploma</Label>
        <Input
          type="file"
          id="diploma"
          onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, diploma: e.target.files?.[0] || null } })}
        />
        <Label htmlFor="workCertificate">Work Certificate</Label>
        <Input
          type="file"
          id="workCertificate"
          onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, workCertificate: e.target.files?.[0] || null } })}
        />
        <Label htmlFor="photo">Photo</Label>
        <Input
          type="file"
          id="photo"
          onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, photo: e.target.files?.[0] || null } })}
        />
      </div>
      <Button onClick={() => console.log("Submit payment and documents")}>Submit</Button>
    </div>
  )
}

export default GuaranteeAndPayment