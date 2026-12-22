export type BookingMode = 'smart' | 'custom';
export type WizardStep = 1 | 2 | 3 | 4;

export interface SelectedAddon {
  addonId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface OneClickSelection {
  key: string;
  itemType: 'service' | 'package';
  id: string;
  title: string;
  categoryName: string;
  trackId: string;
  price: number;
  advanceAmount: number;
  imageUrl: string | null;
  addons: SelectedAddon[];
  notes: string;
}

export interface OneClickEventDetails {
  eventType: string;
  eventDate: string;
  eventTime: string;
  location: string;
  venueAddress: string;
  pincode: string;
  guestCount: number | null;
  budget: number | null;
  requirements: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

export type UpdateEventDetail = <K extends keyof OneClickEventDetails>(
  field: K,
  value: OneClickEventDetails[K],
) => void;

/** What survives a trip to the login page and back. */
export interface OneClickDraft {
  step: WizardStep;
  mode: BookingMode;
  smartPackageKey: string | null;
  smartPackageName: string | null;
  selections: OneClickSelection[];
  details: OneClickEventDetails;
}
