import React from "react"
import { Input } from "@/components/common/Input"
import { Label } from "@/components/common/Label"

interface OfferSelectionProps {
  formData: {
    selectedOffer: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const OfferSelection: React.FC<OfferSelectionProps> = ({ formData, setFormData }) => {
  const handleOfferChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, selectedOffer: event.target.value });
  };

  return (
    <div>
      <Label htmlFor="offer">Sélectionnez une offre</Label>
      <select id="offer" value={formData.selectedOffer} onChange={handleOfferChange}>
        <option value="">Choisissez une offre</option>
        <option value="offer1">Offre 1</option>
        <option value="offer2">Offre 2</option>
        <option value="offer3">Offre 3</option>
      </select>
    </div>
  );
};

export default OfferSelection;