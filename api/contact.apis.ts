import { ContactFormData } from "@/types";
import axiosInstance from "./axiosInstance";

const CURRENT_VERSION = "/api/v1";

export const getAllContacts = async () =>
  (await axiosInstance.get(`${CURRENT_VERSION}/contacts`)).data.data;

export const getAllBlockedContacts = async () =>
  (await axiosInstance.get(`${CURRENT_VERSION}/contacts/blocked`)).data.data;

export const createContact = async (payload: ContactFormData) =>
  (await axiosInstance.post(`${CURRENT_VERSION}/contacts`, payload)).data;

export const updateContactById = async (
  contactId: number,
  payload: ContactFormData
) =>
  (await axiosInstance.put(`${CURRENT_VERSION}/contacts/${contactId}`, payload))
    .data;

export const deleteContactById = async (contactId: number) =>
  (await axiosInstance.delete(`${CURRENT_VERSION}/contacts/${contactId}`)).data;

export const detailContactById = async (contactId: number) =>
  (await axiosInstance.get(`${CURRENT_VERSION}/contacts/${contactId}`)).data
    .data;

export const toggleContactById = async (contactId: number) =>
  (
    await axiosInstance.patch(
      `${CURRENT_VERSION}/contacts/${contactId}/toggle-block`
    )
  ).data;
