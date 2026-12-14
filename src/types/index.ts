export type TransactionType = "buy" | "rent";
export type PropertyKind = "apartment" | "house" | "villa" | "plot";
export type PropertyStatus = "Active" | "Pending" | "Draft";
export type InquiryStatus = "New" | "Contacted" | "Closed";
export type UserRole = "buyer" | "owner";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface AuthenticationResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface Amenity {
  id: string;
  name: string;
}

export interface PropertyOwner {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  transaction: TransactionType;
  type: PropertyKind;
  city: string;
  locality: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  furnishing: string;
  status: PropertyStatus;
  postedAt: string;
  description: string;
  images: PropertyImage[];
  amenities: Amenity[];
  owner: PropertyOwner;
  address?: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
