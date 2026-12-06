import { z } from "zod"

import requestsJson from "./institute-requests.json"

// Mirrors `InstituteRequest` in apps/anqac-api/prisma/global/schema.prisma
// (fields from the public "Become an Accredited Institute" form, spec 01/03).
export const requestStatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED"])

export const instituteRequestSchema = z.object({
  id: z.string(),
  instituteName: z.string(),
  contactPerson: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string().nullable(),
  notes: z.string().nullable(),
  status: requestStatusSchema,
  createdAt: z.string(),
})

export type InstituteRequest = z.infer<typeof instituteRequestSchema>
export type RequestStatus = z.infer<typeof requestStatusSchema>

// Sample data until the ERP API is wired up with TanStack Query.
export const sampleInstituteRequests = z
  .array(instituteRequestSchema)
  .parse(requestsJson)
