export type SimpleAddress = {
  address?: string;
  city?: string;
  state?: string;
};

export type Company = {
  address?: SimpleAddress;
};

export type AuthUser = {
  id: number;
  username: string;
  email?: string;
  image?: string;
  birthDate?: string; // "YYYY-MM-DD"
  gender?: string; // "Male" | "Female" | ...
  address?: SimpleAddress;
  company?: Company;
};
