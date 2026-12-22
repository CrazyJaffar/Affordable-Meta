import axios from "axios";

export interface IQuotePayload {
  year: string;
  make: string;
  model: string;
  part: string;
  name: string;
  email: string;
  phone: string;
  comment?: string;
  _honey?: string;
  tracking?: Record<string, string>;
  pageUrl?: string;
}

export interface IContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  comment?: string;
  _honey?: string;
  tracking?: Record<string, string>;
  pageUrl?: string;
}

export const getYearsApi = () => axios.get<Array<{ year: string }>>("/api/years");
export const getMakesApi = () => axios.get<Array<{ make: string }>>("/api/makes");
export const getModelsApi = (make: string) =>
  axios.get<Array<{ make: string; model: string }>>(
    `/api/models/${encodeURIComponent(make)}`
  );
export const getPartsApi = () => axios.get<Array<{ part: string }>>("/api/parts");
export const getServicesApi = () =>
  axios.get<Array<{ service: string }>>("/api/services");

export const postPartsEnquiryApi = (part: IQuotePayload) =>
  axios.post("/api/parts-enquiry/new", { part });

export const postServiceEnquiryApi = (enquiry: IContactPayload) =>
  axios.post("/api/parts-service-enquiry/new", { enquiry });

export const getEnquiryApi = (id: string) =>
  axios.get(`/api/parts-enquiry/${encodeURIComponent(id)}`);
