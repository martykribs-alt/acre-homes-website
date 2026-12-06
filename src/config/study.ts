// Willamette Valley Homeowner Remodeling Study: campaign settings.
// Change values here, not in the page templates.

export const STUDY = {
  campaign: 'willamette_homeowner_study',
  defaultSource: 'direct_mail',
  defaultMedium: 'eddm', // USPS Every Door Direct Mail (Retail)

  // Booking: the site's existing ACRE Google Calendar appointment schedule (same one /book/ embeds).
  // The assessment conversation is limited to 15 minutes. If a dedicated 15-minute schedule is created,
  // replace this URL with it. Set to '' to hide the booking button.
  scheduleUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1ed_6fgtwtyHjokpe2ZhKx_BFiMIPQLPQjzb5Sv1gpJQWq77Iu0uHlUWdqqPGsRPq-6YUGqKp4',

  // Pilot geography. A response from any ZIP still earns an assessment record; ZIPs outside this
  // list are flagged "outside pilot area" for Marty's review. Boundary to be confirmed before launch.
  pilotZips: ['97401', '97403', '97405', '97408', '97330', '97331', '97333', '97370'], // Eugene first, then Corvallis/Philomath

  // Retention placeholders shown in the privacy notice. Confirm before launch.
  retention: {
    research: 'Study answers are kept without names and may be reported only in aggregate.',
    contact: 'Contact details and photographs are kept while your assessment is being prepared and for up to 24 months afterward, unless you ask us to delete them sooner.',
  },
} as const;
