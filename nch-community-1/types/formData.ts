export interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  wilaya: string;
  diploma: string;
  selectedCountries: string[];
  selectedOffer: string;
  paymentMethod: string;
  documents: {
    id: File | null;
    diploma: File | null;
    workCertificate: File | null;
    photo: File | null;
  };
}