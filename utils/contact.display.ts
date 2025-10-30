import { Contact, ContactSection, ContactStatus, ContactTag } from "@/types";

// Tag color theo enum mới
export const getTagColor = (tag: ContactTag) => {
  switch (tag) {
    case ContactTag.FAMILY:
      return "#FF3B30";
    case ContactTag.FRIEND:
      return "#34C759";
    case ContactTag.COLLEAGUE:
      return "#007AFF";
    default:
      return "#8E8E93";
  }
};

// Lọc theo status mới
export const processContacts = (
  contacts: Contact[],
  query: string
): ContactSection[] => {
  const normalized = query.toLowerCase();
  const filtered = contacts.filter(
    (c) =>
      c.status !== ContactStatus.BLOCKED &&
      (c.name.toLowerCase().includes(normalized) ||
        c.phone.includes(normalized))
  );

  const groups = filtered.reduce((acc, c) => {
    const letter = c.name[0]?.toUpperCase() ?? "#";
    (acc[letter] ||= []).push(c);
    return acc;
  }, {} as Record<string, Contact[]>);

  return Object.keys(groups)
    .sort()
    .map((letter) => ({
      title: letter,
      data: groups[letter].sort((a, b) => a.name.localeCompare(b.name)),
    }));
};
