import { google } from 'googleapis';

interface CalendarEvent {
  summary: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  attendeeEmail?: string;
  consultationType: string;
  timeSlot: string;
}

export class CalendarService {
  private calendar: any;
  private auth: any = null;

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth() {
    try {
      // Check if we have Google Calendar credentials
      const privateKey = process.env.GOOGLE_CALENDAR_PRIVATE_KEY?.replace(/\\n/g, '\n');
      const clientEmail = process.env.GOOGLE_CALENDAR_CLIENT_EMAIL;
      
      if (privateKey && clientEmail) {
        this.auth = new google.auth.JWT({
          email: clientEmail,
          key: privateKey,
          scopes: ['https://www.googleapis.com/auth/calendar']
        });
        
        this.calendar = google.calendar({ version: 'v3', auth: this.auth });
        console.log('✓ Google Calendar service initialized');
      } else {
        console.log('⚠ Google Calendar credentials not found - using email fallback');
      }
    } catch (error) {
      console.error('Calendar authentication error:', error);
    }
  }

  async createConsultationEvent(eventData: CalendarEvent): Promise<{ success: boolean; eventId?: string; error?: string }> {
    if (!this.calendar || !this.auth) {
      return { 
        success: false, 
        error: 'Calendar service not initialized - credentials required' 
      };
    }

    try {
      // Parse the time slot to create proper datetime
      const today = new Date();
      const startTime = this.parseTimeSlot(eventData.timeSlot, today);
      const endTime = new Date(startTime.getTime() + (60 * 60 * 1000)); // 1 hour duration

      const event = {
        summary: `${eventData.consultationType} - Primorpho Consultation`,
        description: `${eventData.description}\n\nBooked via Primorpho website\nConsultation Type: ${eventData.consultationType}\nTime Slot: ${eventData.timeSlot}`,
        start: {
          dateTime: startTime.toISOString(),
          timeZone: 'America/New_York',
        },
        end: {
          dateTime: endTime.toISOString(),
          timeZone: 'America/New_York',
        },
        attendees: eventData.attendeeEmail ? [
          { email: 'info@primorpho.com' },
          { email: eventData.attendeeEmail }
        ] : [
          { email: 'info@primorpho.com' }
        ],
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email', minutes: 24 * 60 }, // 24 hours
            { method: 'email', minutes: 60 },      // 1 hour
          ],
        },
      };

      const response = await this.calendar.events.insert({
        calendarId: 'primary', // Uses the primary calendar of info@primorpho.com
        requestBody: event,
        sendUpdates: 'all', // Send email invitations
      });

      return {
        success: true,
        eventId: response.data.id
      };

    } catch (error: any) {
      console.error('Calendar event creation error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create calendar event'
      };
    }
  }

  private parseTimeSlot(timeSlot: string, baseDate: Date): Date {
    // Parse time slots like "9am", "10am", "2pm", etc.
    const timeMatch = timeSlot.match(/(\d+)(am|pm)/i);
    if (!timeMatch) {
      throw new Error(`Invalid time slot format: ${timeSlot}`);
    }

    const hour = parseInt(timeMatch[1]);
    const isPM = timeMatch[2].toLowerCase() === 'pm';
    
    let adjustedHour = hour;
    if (isPM && hour !== 12) {
      adjustedHour = hour + 12;
    } else if (!isPM && hour === 12) {
      adjustedHour = 0;
    }

    const eventDate = new Date(baseDate);
    eventDate.setHours(adjustedHour, 0, 0, 0);
    
    return eventDate;
  }

  async getCalendarAvailability(date: Date): Promise<{ available: boolean; conflictingEvents?: any[] }> {
    if (!this.calendar || !this.auth) {
      return { available: true }; // Assume available if no calendar access
    }

    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      const response = await this.calendar.events.list({
        calendarId: 'primary',
        timeMin: startOfDay.toISOString(),
        timeMax: endOfDay.toISOString(),
        singleEvents: true,
        orderBy: 'startTime',
      });

      const events = response.data.items || [];
      
      return {
        available: events.length === 0,
        conflictingEvents: events
      };

    } catch (error: any) {
      console.error('Calendar availability check error:', error);
      return { available: true }; // Default to available on error
    }
  }
}

export const calendarService = new CalendarService();