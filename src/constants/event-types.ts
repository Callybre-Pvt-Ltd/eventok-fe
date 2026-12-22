/** `value` is what the API stores, so it stays in English whatever the page language. */
export const EVENT_TYPE_OPTIONS = [
  { value: 'Wedding', labelKey: 'planner.eventWedding' },
  { value: 'Reception', labelKey: 'planner.eventReception' },
  { value: 'Engagement', labelKey: 'planner.eventEngagement' },
  { value: 'Haldi & Mehndi', labelKey: 'planner.eventHaldi' },
  { value: 'Sangeet', labelKey: 'planner.eventSangeet' },
  { value: 'Birthday', labelKey: 'planner.eventBirthday' },
  { value: 'Anniversary', labelKey: 'planner.eventAnniversary' },
  { value: 'Baby Shower', labelKey: 'planner.eventBabyShower' },
  { value: 'Housewarming', labelKey: 'planner.eventHousewarming' },
  { value: 'Corporate Event', labelKey: 'planner.eventCorporate' },
  { value: 'Other', labelKey: 'planner.eventOther' },
] as const;

/** The shop section whose services suit each event best. */
export const EVENT_CATALOG_TYPE: Record<string, string> = {
  Wedding: 'wedding',
  Reception: 'wedding',
  Engagement: 'wedding',
  'Haldi & Mehndi': 'wedding',
  Sangeet: 'wedding',
  Birthday: 'birthday',
  Anniversary: 'anniversary',
  'Baby Shower': 'baby-shower',
  Housewarming: 'home-decoration',
  'Corporate Event': 'corporate',
};
