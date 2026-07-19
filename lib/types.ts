export type SubmissionStatus =
  | "processing"
  | "ready"
  | "needs_info"
  | "in_review"
  | "quoted"
  | "declined";

export type SubmissionType = "new" | "renewal" | "endorsement";

export type AttachmentType = "acord" | "loss_run" | "sov" | "email" | "other";

export interface Attachment {
  id: string;
  name: string;
  type: AttachmentType;
  pages?: number;
}

export interface Broker {
  name: string;
  company: string;
  email: string;
  initials: string;
}

export interface Insured {
  name: string;
  industry: string;
  address: string;
  revenue?: string;
  employees?: number;
}

/** A single field the AI extracted from the source documents. */
export interface ExtractedField {
  id: string;
  section: "Insured Information" | "Coverage Request" | "Loss History" | "Operations";
  label: string;
  value: string;
  /** 0–100. Below 85 the UI flags the field for human review. */
  confidence: number;
  /** Which attachment the value came from. */
  sourceId: string;
  /** The exact snippet in the source doc that produced this value. */
  sourceSnippet: string;
}

export interface Submission {
  id: string;
  broker: Broker;
  insured: Insured;
  type: SubmissionType;
  status: SubmissionStatus;
  receivedAt: string;
  effectiveDate: string;
  linesOfBusiness: string[];
  attachments: Attachment[];
  emailSubject: string;
  emailBody?: string;
  extractedFields?: ExtractedField[];
}

export interface QuoteStep {
  id: number;
  title: string;
  description: string;
  optional?: boolean;
}
