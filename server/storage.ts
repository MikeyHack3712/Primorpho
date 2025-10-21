import {
  users,
  contactSubmissions,
  slotReservations,
  auditResults,
  moodBoards,
  consultations,
  clients,
  projects,
  projectMilestones,
  deliverables,
  invoices,
  projectNotes,
  projectUpdates,
  projectStatusHistory,
  type User,
  type UpsertUser,
  type ContactSubmission,
  type InsertContactSubmission,
  type SlotReservation,
  type InsertSlotReservation,
  type AuditResult,
  type InsertAuditResult,
  type MoodBoard,
  type InsertMoodBoard,
  type Consultation,
  type InsertConsultation,
  type Client,
  type InsertClient,
  type Project,
  type InsertProject,
  type ProjectMilestone,
  type InsertProjectMilestone,
  type Deliverable,
  type InsertDeliverable,
  type Invoice,
  type InsertInvoice,
  type ProjectNote,
  type InsertProjectNote,
  type ProjectUpdate,
  type InsertProjectUpdate,
  type ProjectStatusHistory,
  type InsertProjectStatusHistory,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Primorpho Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Contact submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  updateContactSubmissionStatus(id: number, status: string): Promise<void>;
  
  // Slot reservations
  createSlotReservation(reservation: InsertSlotReservation): Promise<SlotReservation>;
  getSlotReservations(): Promise<SlotReservation[]>;
  updateSlotReservationStatus(id: number, status: string): Promise<void>;
  
  // Audit results
  createAuditResult(audit: InsertAuditResult): Promise<AuditResult>;
  getAuditResults(): Promise<AuditResult[]>;
  getAuditResultByUrl(url: string): Promise<AuditResult | undefined>;
  
  // Mood boards
  createMoodBoard(moodBoard: InsertMoodBoard): Promise<MoodBoard>;
  getMoodBoards(): Promise<MoodBoard[]>;
  getMoodBoardById(id: number): Promise<MoodBoard | undefined>;
  updateMoodBoard(id: number, updates: Partial<InsertMoodBoard>): Promise<void>;
  
  // Consultations
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
  getConsultationById(id: number): Promise<Consultation | undefined>;
  updateConsultation(id: number, updates: Partial<InsertConsultation>): Promise<void>;
  getConsultationsByEmail(email: string): Promise<Consultation[]>;
  
  // Client Portal operations
  // Client management
  createClient(client: InsertClient): Promise<Client>;
  getClientByEmail(email: string): Promise<Client | undefined>;
  getClientById(id: number): Promise<Client | undefined>;
  updateClient(id: number, updates: Partial<InsertClient>): Promise<void>;
  
  // Project management
  createProject(project: InsertProject): Promise<Project>;
  getProjectsByClientId(clientId: number): Promise<Project[]>;
  getProjectById(id: number): Promise<Project | undefined>;
  updateProject(id: number, updates: Partial<InsertProject>): Promise<void>;
  
  // Milestones
  createMilestone(milestone: InsertProjectMilestone): Promise<ProjectMilestone>;
  getMilestonesByProjectId(projectId: number): Promise<ProjectMilestone[]>;
  updateMilestone(id: number, updates: Partial<InsertProjectMilestone>): Promise<void>;
  
  // Deliverables
  createDeliverable(deliverable: InsertDeliverable): Promise<Deliverable>;
  getDeliverablesByProjectId(projectId: number): Promise<Deliverable[]>;
  updateDeliverable(id: number, updates: Partial<InsertDeliverable>): Promise<void>;
  
  // Invoices
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  getInvoicesByProjectId(projectId: number): Promise<Invoice[]>;
  updateInvoice(id: number, updates: Partial<InsertInvoice>): Promise<void>;
  
  // Project Notes
  createProjectNote(note: InsertProjectNote): Promise<ProjectNote>;
  getProjectNotesByProjectId(projectId: number): Promise<ProjectNote[]>;
  
  // Project Updates
  createProjectUpdate(update: InsertProjectUpdate): Promise<ProjectUpdate>;
  getProjectUpdatesByProjectId(projectId: number): Promise<ProjectUpdate[]>;
  getLatestProjectUpdate(projectId: number): Promise<ProjectUpdate | undefined>;
  
  // Project Status History
  createProjectStatusHistory(statusHistory: InsertProjectStatusHistory): Promise<ProjectStatusHistory>;
  getProjectStatusHistory(projectId: number): Promise<ProjectStatusHistory[]>;
  
  // Admin project management
  updateProjectStatus(projectId: number, newStatus: string, notes?: string): Promise<void>;
  updateProjectProgress(projectId: number, progressPercentage: number): Promise<void>;
  getProjects(): Promise<Project[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Primorpho Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Contact submissions
  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [result] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return result;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt));
  }

  async updateContactSubmissionStatus(id: number, status: string): Promise<void> {
    await db
      .update(contactSubmissions)
      .set({ status })
      .where(eq(contactSubmissions.id, id));
  }

  // Slot reservations
  async createSlotReservation(reservation: InsertSlotReservation): Promise<SlotReservation> {
    const [result] = await db
      .insert(slotReservations)
      .values(reservation)
      .returning();
    return result;
  }

  async getSlotReservations(): Promise<SlotReservation[]> {
    return await db
      .select()
      .from(slotReservations)
      .orderBy(desc(slotReservations.createdAt));
  }

  async updateSlotReservationStatus(id: number, status: string): Promise<void> {
    await db
      .update(slotReservations)
      .set({ status })
      .where(eq(slotReservations.id, id));
  }

  // Audit results
  async createAuditResult(audit: InsertAuditResult): Promise<AuditResult> {
    const [result] = await db
      .insert(auditResults)
      .values(audit)
      .returning();
    return result;
  }

  async getAuditResults(): Promise<AuditResult[]> {
    return await db
      .select()
      .from(auditResults)
      .orderBy(desc(auditResults.createdAt));
  }

  async getAuditResultByUrl(url: string): Promise<AuditResult | undefined> {
    const [result] = await db
      .select()
      .from(auditResults)
      .where(eq(auditResults.websiteUrl, url))
      .orderBy(desc(auditResults.createdAt))
      .limit(1);
    return result;
  }

  // Mood boards
  async createMoodBoard(moodBoard: InsertMoodBoard): Promise<MoodBoard> {
    const [result] = await db
      .insert(moodBoards)
      .values(moodBoard)
      .returning();
    return result;
  }

  async getMoodBoards(): Promise<MoodBoard[]> {
    return await db
      .select()
      .from(moodBoards)
      .orderBy(desc(moodBoards.createdAt));
  }

  async getMoodBoardById(id: number): Promise<MoodBoard | undefined> {
    const [result] = await db
      .select()
      .from(moodBoards)
      .where(eq(moodBoards.id, id));
    return result;
  }

  async updateMoodBoard(id: number, updates: Partial<InsertMoodBoard>): Promise<void> {
    await db
      .update(moodBoards)
      .set(updates)
      .where(eq(moodBoards.id, id));
  }

  // Consultations implementation
  async createConsultation(consultation: InsertConsultation): Promise<Consultation> {
    const [result] = await db
      .insert(consultations)
      .values(consultation)
      .returning();
    return result;
  }

  async getConsultations(): Promise<Consultation[]> {
    return await db
      .select()
      .from(consultations)
      .orderBy(desc(consultations.createdAt));
  }

  async getConsultationById(id: number): Promise<Consultation | undefined> {
    const [result] = await db
      .select()
      .from(consultations)
      .where(eq(consultations.id, id));
    return result;
  }

  async updateConsultation(id: number, updates: Partial<InsertConsultation>): Promise<void> {
    await db
      .update(consultations)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(consultations.id, id));
  }

  async getConsultationsByEmail(email: string): Promise<Consultation[]> {
    return await db
      .select()
      .from(consultations)
      .where(eq(consultations.email, email))
      .orderBy(desc(consultations.createdAt));
  }

  // Client Portal implementation
  // Client management
  async createClient(clientData: InsertClient): Promise<Client> {
    const [client] = await db.insert(clients).values(clientData).returning();
    return client;
  }

  async getClientByEmail(email: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.email, email));
    return client;
  }

  async getClientById(id: number): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client;
  }

  async updateClient(id: number, updates: Partial<InsertClient>): Promise<void> {
    await db.update(clients).set(updates).where(eq(clients.id, id));
  }

  // Project management
  async createProject(projectData: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(projectData).returning();
    return project;
  }

  async getProjectsByClientId(clientId: number): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.clientId, clientId)).orderBy(desc(projects.createdAt));
  }

  async getProjectById(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async updateProject(id: number, updates: Partial<InsertProject>): Promise<void> {
    await db.update(projects).set(updates).where(eq(projects.id, id));
  }

  // Milestones
  async createMilestone(milestoneData: InsertProjectMilestone): Promise<ProjectMilestone> {
    const [milestone] = await db.insert(projectMilestones).values(milestoneData).returning();
    return milestone;
  }

  async getMilestonesByProjectId(projectId: number): Promise<ProjectMilestone[]> {
    return await db.select().from(projectMilestones).where(eq(projectMilestones.projectId, projectId)).orderBy(projectMilestones.order);
  }

  async updateMilestone(id: number, updates: Partial<InsertProjectMilestone>): Promise<void> {
    await db.update(projectMilestones).set(updates).where(eq(projectMilestones.id, id));
  }

  // Deliverables
  async createDeliverable(deliverableData: InsertDeliverable): Promise<Deliverable> {
    const [deliverable] = await db.insert(deliverables).values(deliverableData).returning();
    return deliverable;
  }

  async getDeliverablesByProjectId(projectId: number): Promise<Deliverable[]> {
    return await db.select().from(deliverables).where(eq(deliverables.projectId, projectId)).orderBy(desc(deliverables.uploadedAt));
  }

  async updateDeliverable(id: number, updates: Partial<InsertDeliverable>): Promise<void> {
    await db.update(deliverables).set(updates).where(eq(deliverables.id, id));
  }

  // Invoices
  async createInvoice(invoiceData: InsertInvoice): Promise<Invoice> {
    const [invoice] = await db.insert(invoices).values(invoiceData).returning();
    return invoice;
  }

  async getInvoicesByProjectId(projectId: number): Promise<Invoice[]> {
    return await db.select().from(invoices).where(eq(invoices.projectId, projectId)).orderBy(desc(invoices.createdAt));
  }

  async updateInvoice(id: number, updates: Partial<InsertInvoice>): Promise<void> {
    await db.update(invoices).set(updates).where(eq(invoices.id, id));
  }

  // Project Notes
  async createProjectNote(noteData: InsertProjectNote): Promise<ProjectNote> {
    const [note] = await db.insert(projectNotes).values(noteData).returning();
    return note;
  }

  async getProjectNotesByProjectId(projectId: number): Promise<ProjectNote[]> {
    return await db.select().from(projectNotes).where(eq(projectNotes.projectId, projectId)).orderBy(desc(projectNotes.createdAt));
  }

  // Project Updates
  async createProjectUpdate(updateData: InsertProjectUpdate): Promise<ProjectUpdate> {
    const [update] = await db.insert(projectUpdates).values(updateData).returning();
    return update;
  }

  async getProjectUpdatesByProjectId(projectId: number): Promise<ProjectUpdate[]> {
    return await db.select().from(projectUpdates).where(eq(projectUpdates.projectId, projectId)).orderBy(desc(projectUpdates.createdAt));
  }

  async getLatestProjectUpdate(projectId: number): Promise<ProjectUpdate | undefined> {
    const [update] = await db.select().from(projectUpdates).where(eq(projectUpdates.projectId, projectId)).orderBy(desc(projectUpdates.createdAt)).limit(1);
    return update;
  }

  // Project Status History
  async createProjectStatusHistory(statusData: InsertProjectStatusHistory): Promise<ProjectStatusHistory> {
    const [status] = await db.insert(projectStatusHistory).values(statusData).returning();
    return status;
  }

  async getProjectStatusHistory(projectId: number): Promise<ProjectStatusHistory[]> {
    return await db.select().from(projectStatusHistory).where(eq(projectStatusHistory.projectId, projectId)).orderBy(desc(projectStatusHistory.changedAt));
  }

  // Admin project management
  async updateProjectStatus(projectId: number, newStatus: string, notes?: string): Promise<void> {
    // Get current project status
    const [currentProject] = await db.select().from(projects).where(eq(projects.id, projectId));
    if (!currentProject) throw new Error("Project not found");

    // Update project status
    await db.update(projects).set({ status: newStatus }).where(eq(projects.id, projectId));

    // Create status history entry
    await this.createProjectStatusHistory({
      projectId,
      oldStatus: currentProject.status,
      newStatus,
      notes: notes || null,
    });

    // Create update notification for client
    await this.createProjectUpdate({
      projectId,
      title: "Project Status Updated",
      message: `Your project status has been updated to: ${newStatus}${notes ? ` - ${notes}` : ''}`,
      updateType: "status_change",
    });
  }

  async updateProjectProgress(projectId: number, progressPercentage: number): Promise<void> {
    // Create progress update for client
    await this.createProjectUpdate({
      projectId,
      title: "Progress Update",
      message: `Your project is now ${progressPercentage}% complete!`,
      updateType: "general",
      progressPercentage,
    });
  }

  async getProjects(): Promise<Project[]> {
    // Get all projects with client information for admin dashboard
    const projectsWithClients = await db
      .select({
        id: projects.id,
        name: projects.name,
        status: projects.status,
        packageType: projects.packageType,
        totalAmount: projects.totalAmount,
        startDate: projects.startDate,
        expectedCompletion: projects.expectedCompletion,
        actualCompletion: projects.actualCompletion,
        createdAt: projects.createdAt,
        clientId: projects.clientId,
        client: {
          firstName: clients.firstName,
          lastName: clients.lastName,
          company: clients.company,
          email: clients.email,
        }
      })
      .from(projects)
      .leftJoin(clients, eq(projects.clientId, clients.id))
      .orderBy(desc(projects.createdAt));

    return projectsWithClients as any[];
  }
}

export const storage = new DatabaseStorage();
