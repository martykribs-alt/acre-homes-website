// Willamette Valley Homeowner Remodeling Study: campaign settings.
// Change values here, not in the page templates.

export const STUDY = {
  campaign: 'willamette_homeowner_study',
  defaultSource: 'direct_mail',
  defaultMedium: 'postcard',

  // Google Calendar appointment schedule for "ACRE — Home Opportunity Conversation" (15–20 min).
  // Leave empty until the schedule exists in Google Calendar. While empty, the site does NOT show
  // a booking button; it records the participant's contact details and says ACRE will reach out.
  scheduleUrl: '',

  // Pilot geography. A response from any ZIP still earns an assessment record; ZIPs outside this
  // list are flagged "outside pilot area" for Marty's review. Boundary to be confirmed before launch.
  pilotZips: ['97330', '97331', '97333', '97370'],

  // Retention placeholders shown in the privacy notice. Confirm before launch.
  retention: {
    research: 'Study answers are kept without names and may be reported only in aggregate.',
    contact: 'Contact details and photographs are kept while your assessment is being prepared and for up to 24 months afterward, unless you ask us to delete them sooner.',
  },
} as const;
