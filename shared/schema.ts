import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  boolean,
  integer,
  decimal,
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Primorpho Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Primorpho Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Contact submissions table
export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  business: text("business"),
  phone: text("phone"),
  package: text("package"),
  details: text("details"),
  isAuditRequest: boolean("is_audit_request").default(false),
  websiteUrl: text("website_url"),
  priority: text("priority").default("normal"),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Slot reservations table
export const slotReservations = pgTable("slot_reservations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  business: text("business"),
  phone: text("phone"),
  package: text("package").notNull(),
  preferredSlot: text("preferred_slot").notNull(),
  projectDetails: text("project_details"),
  budget: text("budget"),
  timeline: text("timeline"),
  status: text("status").default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Website audit results table
export const auditResults = pgTable("audit_results", {
  id: serial("id").primaryKey(),
  websiteUrl: text("website_url").notNull(),
  loadTime: integer("load_time"),
  overallScore: integer("overall_score"),
  performanceScore: integer("performance_score"),
  seoScore: integer("seo_score"),
  securityScore: integer("security_score"),
  mobileScore: integer("mobile_score"),
  accessibilityScore: integer("accessibility_score"),
  technicalScore: integer("technical_score"),
  contentScore: integer("content_score"),
  recommendations: jsonb("recommendations"),
  lighthouseData: jsonb("lighthouse_data"),
  metrics: jsonb("metrics"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Mood boards table
export const moodBoards = pgTable("mood_boards", {
  id: serial("id").primaryKey(),
  projectName: text("project_name").notNull(),
  projectType: text("project_type").notNull(),
  targetAudience: text("target_audience").notNull(),
  businessGoals: text("business_goals").notNull(),
  brandPersonality: text("brand_personality").array().notNull(),
  colorPreferences: text("color_preferences").array().notNull(),
  stylePreferences: text("style_preferences").array().notNull(),
  inspirationDescription: text("inspiration_description"),
  generatedBoard: jsonb("generated_board"),
  clientEmail: text("client_email"),
  status: text("status").default("draft"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Consultations table
export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  consultationType: text("consultation_type").notNull(),
  preferredDate: timestamp("preferred_date"),
  preferredTime: text("preferred_time"),
  projectDetails: text("project_details"),
  budget: text("budget"),
  timeline: text("timeline"),
  currentWebsite: text("current_website"),
  goals: text("goals"),
  status: text("status").default("scheduled"), // scheduled, completed, cancelled, rescheduled
  meetingLink: text("meeting_link"),
  notes: text("notes"),
  calendarEventId: text("calendar_event_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Client Portal Tables
export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  email: text("email").unique().notNull(),
  password: text("password").notNull(), // hashed
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  company: text("company"),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status").notNull(), // "Discovery", "Design Phase", "Development", "Testing", "Complete", "On Hold"
  packageType: text("package_type").notNull(), // "Essential Presence", "Business Engine", "Custom Enterprise"
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  startDate: timestamp("start_date").defaultNow().notNull(),
  expectedCompletion: timestamp("expected_completion"),
  actualCompletion: timestamp("actual_completion"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const projectMilestones = pgTable("project_milestones", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull(), // "pending", "in_progress", "completed", "blocked"
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  order: integer("order").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const deliverables = pgTable("deliverables", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  fileUrl: text("file_url"),
  fileName: text("file_name"),
  fileType: text("file_type"), // "design", "document", "link", "image"
  isPublic: boolean("is_public").default(false).notNull(), // whether client can see it
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  invoiceNumber: text("invoice_number").unique().notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description").notNull(),
  status: text("status").notNull(), // "pending", "paid", "overdue", "cancelled"
  dueDate: timestamp("due_date").notNull(),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const projectNotes = pgTable("project_notes", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  authorId: integer("author_id"), // null for admin, client_id for client
  authorType: text("author_type").notNull(), // "admin" or "client"
  content: text("content").notNull(),
  isInternal: boolean("is_internal").default(false).notNull(), // admin-only notes
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Project Updates - for developer-to-client communications
export const projectUpdates = pgTable("project_updates", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  updateType: varchar("update_type", { length: 50 }).notNull().default("general"), // general, milestone, status_change
  progressPercentage: integer("progress_percentage"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  createdBy: varchar("created_by", { length: 100 }).notNull().default("admin"),
});

// Project Status History - track status changes
export const projectStatusHistory = pgTable("project_status_history", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  oldStatus: varchar("old_status", { length: 50 }),
  newStatus: varchar("new_status", { length: 50 }).notNull(),
  changedAt: timestamp("changed_at").defaultNow().notNull(),
  changedBy: varchar("changed_by", { length: 100 }).notNull().default("admin"),
  notes: text("notes"),
});

// Add onboarding-specific tables
export const clientDocuments = pgTable("client_documents", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id, { onDelete: "cascade" }).notNull(),
  projectId: integer("project_id").references(() => projects.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  type: text("type").notNull(), // contract, invoice, deliverable, resource
  filePath: text("file_path"),
  fileUrl: text("file_url"),
  status: text("status").notNull().default("pending"), // pending, signed, approved, rejected
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const clientMessages = pgTable("client_messages", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id, { onDelete: "cascade" }).notNull(),
  projectId: integer("project_id").references(() => projects.id, { onDelete: "cascade" }),
  fromClient: boolean("from_client").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const onboardingSteps = pgTable("onboarding_steps", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id, { onDelete: "cascade" }).notNull(),
  step: text("step").notNull(), // welcome, intake, overview, contract, payment, portal-setup
  status: text("status").notNull().default("pending"), // pending, completed, skipped
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

export type InsertSlotReservation = typeof slotReservations.$inferInsert;
export type SlotReservation = typeof slotReservations.$inferSelect;

export type InsertAuditResult = typeof auditResults.$inferInsert;
export type AuditResult = typeof auditResults.$inferSelect & {
  lighthouseData?: {
    fcp?: number;
    lcp?: number;
    cls?: number;
    tbt?: number;
    speedIndex?: number;
    finalUrl?: string;
  };
};

export type InsertMoodBoard = typeof moodBoards.$inferInsert;
export type MoodBoard = typeof moodBoards.$inferSelect;

export type InsertConsultation = typeof consultations.$inferInsert;
export type Consultation = typeof consultations.$inferSelect;

// Client Portal Types (keeping existing structure)
export type Client = typeof clients.$inferSelect;
export type InsertClient = typeof clients.$inferInsert;
export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;
export type ProjectMilestone = typeof projectMilestones.$inferSelect;
export type InsertProjectMilestone = typeof projectMilestones.$inferInsert;
export type ClientDocument = typeof clientDocuments.$inferSelect;
export type InsertClientDocument = typeof clientDocuments.$inferInsert;
export type ClientMessage = typeof clientMessages.$inferSelect;
export type InsertClientMessage = typeof clientMessages.$inferInsert;
export type OnboardingStep = typeof onboardingSteps.$inferSelect;
export type InsertOnboardingStep = typeof onboardingSteps.$inferInsert;

export type InsertDeliverable = typeof deliverables.$inferInsert;
export type Deliverable = typeof deliverables.$inferSelect;

export type InsertInvoice = typeof invoices.$inferInsert;
export type Invoice = typeof invoices.$inferSelect;

export type InsertProjectNote = typeof projectNotes.$inferInsert;
export type ProjectNote = typeof projectNotes.$inferSelect;

export type InsertProjectUpdate = typeof projectUpdates.$inferInsert;
export type ProjectUpdate = typeof projectUpdates.$inferSelect;

export type InsertProjectStatusHistory = typeof projectStatusHistory.$inferInsert;
export type ProjectStatusHistory = typeof projectStatusHistory.$inferSelect;

// Validation schemas
export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions);
export const insertSlotReservationSchema = createInsertSchema(slotReservations);
export const insertAuditResultSchema = createInsertSchema(auditResults);
export const insertMoodBoardSchema = createInsertSchema(moodBoards);
export const insertConsultationSchema = createInsertSchema(consultations);

// Form schemas with validation
export const contactFormSchema = insertContactSubmissionSchema.pick({
  name: true,
  email: true,
  business: true,
  phone: true,
  package: true,
  details: true,
  websiteUrl: true,
});

export const slotReservationFormSchema = insertSlotReservationSchema.pick({
  name: true,
  email: true,
  business: true,
  phone: true,
  package: true,
  preferredSlot: true,
  projectDetails: true,
  budget: true,
  timeline: true,
});

export const auditFormSchema = z.object({
  websiteUrl: z.string().min(1, "Please enter a website URL").trim(),
});

export const moodBoardFormSchema = insertMoodBoardSchema.pick({
  projectName: true,
  projectType: true,
  targetAudience: true,
  businessGoals: true,
  brandPersonality: true,
  colorPreferences: true,
  stylePreferences: true,
  inspirationDescription: true,
  clientEmail: true,
});

export const consultationFormSchema = insertConsultationSchema.pick({
  name: true,
  email: true,
  phone: true,
  company: true,
  consultationType: true,
  preferredDate: true,
  preferredTime: true,
  projectDetails: true,
  budget: true,
  timeline: true,
  currentWebsite: true,
  goals: true,
}).extend({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  consultationType: z.string().min(1, "Please select a consultation type"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  preferredTime: z.string().min(1, "Please select a preferred time"),
});

// Client Portal Form Schemas
export const clientLoginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const createClientSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
});

export const projectNoteSchema = z.object({
  content: z.string().min(1, "Note content is required"),
});

// Project update schemas
export const projectUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  message: z.string().min(1, "Message is required").max(10000, "Message is too long"),
  updateType: z.enum(["general", "milestone", "status_change"]).default("general"),
  progressPercentage: z.number().min(0).max(100).optional(),
});

export const projectStatusUpdateSchema = z.object({
  status: z.string().min(1, "Status is required"),
  notes: z.string().optional(),
});

export const projectProgressSchema = z.object({
  progressPercentage: z.number().min(0).max(100),
});

// Client Intake Form Schema
export const clientIntakeSchema = z.object({
  // Personal Information
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  company: z.string().min(1, "Company name is required"),
  position: z.string().min(1, "Position is required"),
  
  // Project Details
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  
  // Business Goals
  primaryGoal: z.string().min(1, "Primary goal is required"),
  targetAudience: z.string().min(1, "Target audience is required"),
  currentWebsite: z.string().optional(),
  
  // Features & Functionality
  requiredFeatures: z.array(z.string()).min(1, "Please select at least one required feature"),
  ecommerceNeeds: z.string().optional(),
  contentManagement: z.string().optional(),
  
  // Design & Branding
  designStyle: z.string().min(1, "Please select a design style"),
  brandColors: z.string().optional(),
  inspiration: z.string().optional(),
  
  // Technical Requirements
  hostingPreference: z.string().optional(),
  domainStatus: z.string().optional(),
  integrations: z.array(z.string()).default([]),
  
  // Communication & Process
  communicationPreference: z.string().min(1, "Please select a communication preference"),
  availabilityWindows: z.array(z.string()).default([]),
  
  // Additional Information
  additionalRequirements: z.string().optional(),
  previousExperience: z.string().optional(),
  hearAboutUs: z.string().optional(),
  
  // Agreement
  agreesToTerms: z.boolean().refine(val => val === true, "You must agree to the terms and conditions"),
});

export type ClientIntakeForm = z.infer<typeof clientIntakeSchema>;
