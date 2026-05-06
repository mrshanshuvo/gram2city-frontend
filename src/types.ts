import React from "react";

export interface Notification {
  _id: string;
  type: string;
  message: string;
  time: string;
}

export interface Parcel {
  _id: string;
  trackingId?: string;
  parcelName: string;
  parcelType: string;
  parcelWeight: number;
  weight?: number; // Added: Consistency with backend
  receiverName: string;
  receiverPhoneNumber: string;
  deliveryAddress: string;
  deliveryDate: string;
  creation_date?: string;
  createdAt?: string; // Added: For sorting and display
  
  senderEmail?: string;
  senderName?: string;
  senderContact?: string;
  senderRegion?: string;
  senderAddress?: string;
  senderServiceCenter?: string;
  
  receiverRegion?: string;
  price?: number;
  cost?: number;
  
  status?: "pending" | "on-the-way" | "delivered" | "cancelled";
  delivery_status?: string;
  
  pickupInstruction?: string;
  deliveryInstruction?: string;

  // Additional fields for compatibility
  phoneNumber?: string;
  bookingDate?: string;
  deliveryAddressLatitude?: number;
  deliveryAddressLongitude?: number;
  
  assigned_rider_id?: string;
  assigned_rider_name?: string;
  assigned_rider_email?: string;
}

export interface Gram2CityLogoProps {
  width?: string;
  className?: string;
}

export interface NavItemProps {
  to: string;
  children: React.ReactNode;
  icon?: any; // LucideIcon type can be tricky to export centrally without specific imports
  end?: boolean;
}

export interface FooterProps {
  foundingYear?: number;
}

export interface ServiceCenter {
  region: string;
  district: string;
  city: string;
  covered_area: string[];
  status: string;
  flowchart: string;
  longitude: number;
  latitude: number;
}
