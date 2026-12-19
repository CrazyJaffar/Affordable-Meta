import axios from "axios";

export interface IQuotePayload {
  year: string;
  make: string;
  model: string;
  part: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  _honey?: string;
  tracking?: Record<string, string>;
  pageUrl?: string;
}

export interface IContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message?: string;
  _honey?: string;
  tracking?: Record<string, string>;
  pageUrl?: string;
}

export const postPartsEnquiryApi = (part: IQuotePayload) =>
  axios.post("/api/parts-enquiry/new", { part });

export const postServiceEnquiryApi = (enquiry: IContactPayload) =>
  axios.post("/api/parts-service-enquiry/new", { enquiry });
