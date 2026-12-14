export type IdentityType = "anonymous" | "identified";

export type AspirationStatus =
  | "submitted"
  | "reviewed"
  | "progress"
  | "resolved"
  | "rejected";

export interface AspirationPayload {
  category_id: number;
  title: string;
  description: string;
  identity_type: IdentityType;
  sender_name?: string;
  sender_class?: string;
  contact?: string;
}
