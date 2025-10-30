export enum ContactTag {
  FAMILY = "FAMILY",
  FRIEND = "FRIEND",
  COLLEAGUE = "COLLEAGUE",
  OTHER = "OTHER",
}

export enum ContactStatus {
  CONNECTED = "CONNECTED",
  BLOCKED = "BLOCKED",
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  tag: ContactTag;
  status: ContactStatus;
}

export interface ContactFormData {
  name: string;
  phone: string;
  tag: ContactTag;
}

export interface ContactSection {
  title: string;
  data: Contact[];
}
