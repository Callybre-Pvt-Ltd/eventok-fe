import type { AddressSnapshot } from './address';

export type BookingStatus =
  | 'requested'
  | 'admin_review'
  | 'vendor_assigned'
  | 'pending_vendor_acceptance'
  | 'payment_pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'disputed'
  | 'rejected'
  | 'cancelled';

export type PricingMode = 'quotation' | 'direct_service' | 'direct_package';

export interface AddonSelection {
  addon_id: string;
  name: string;
  unit_price: string;
  quantity: number;
}

export interface BookingRequest {
  id: string;
  customerId: string;
  vendorId: string;
  eventDate: string;
  eventType: string;
  guestCount: number;
  city: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface Booking extends BookingRequest {
  assignedVendorId?: string;
  adminNotes?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  serviceName?: string;
  serviceCategory?: string;
  vendorName?: string;
  vendorPhone?: string;
  vendorBusinessName?: string;
  totalAmount?: string | number;
  pricingMode?: PricingMode;
  serviceId?: string | null;
  packageId?: string | null;
  consolidatedBookingId?: string | null;
  consolidatedReference?: string | null;
  commissionAmount?: string | number | null;
  advanceAmount?: string | number | null;
  addonSelections?: AddonSelection[];
  customizations?: Record<string, unknown> | null;
  addressId?: string | null;
  addressSnapshot?: AddressSnapshot | null;
  eventLocation?: string | null;
  eventTime?: string | null;
  paymentStatus?: string | null;
  /** What the vendor told the customer when declining the request. */
  rejectionReason?: string | null;
  /** The other side of the deal, released only once the booking is confirmed. */
  counterpartyName?: string;
  counterpartyPhone?: string;
}

/** One page of bookings plus the totals the pager needs. */
export interface BookingPage {
  items: Booking[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

export interface ConsolidatedItemAddonInput {
  addon_id: string;
  quantity: number;
}

export interface ConsolidatedItemInput {
  service_id?: string;
  package_id?: string;
  addons?: ConsolidatedItemAddonInput[];
  customizations?: Record<string, unknown>;
  notes?: string;
}

export type AvailabilityCheckStatus =
  | 'AVAILABLE'
  | 'ON_REQUEST'
  | 'UNAVAILABLE';

export interface ConsolidatedAvailabilityCheck {
  item_id: string;
  item_type: 'service' | 'package';
  title: string;
  category_name: string | null;
  category_slug: string | null;
  image_url: string | null;
  unit_price: string | number;
  addon_total: string | number;
  line_total: string | number;
  advance_amount: string | number;
  commission_amount: string | number;
  availability_status: AvailabilityCheckStatus;
  availability_reason: string;
  is_bookable: boolean;
}

export interface ConsolidatedPreviewRequest {
  event_date?: string | null;
  event_type: string;
  location?: string | null;
  guest_count?: number | null;
  items: ConsolidatedItemInput[];
}

export interface ConsolidatedPreviewResponse {
  event_date: string | null;
  location: string | null;
  guest_count: number | null;
  items: ConsolidatedAvailabilityCheck[];
  estimated_total: string | number;
  advance_amount: string | number;
  balance_amount: string | number;
  vendor_partner_count: number;
  all_available: boolean;
  summary_message: string;
}

export interface ConsolidatedBookingCreatePayload {
  source_mode: 'smart_package' | 'custom_event' | 'cart';
  smart_package_key?: string | null;
  smart_package_name?: string | null;
  event_type: string;
  event_date: string;
  event_time?: string | null;
  address_id?: string | null;
  address_snapshot?: {
    address_id?: string | null;
    full_name: string;
    mobile_number: string;
    house_flat_no: string;
    street_area: string;
    landmark?: string | null;
    city: string;
    state: string;
    pincode: string;
    address_type?: 'HOME' | 'WORK' | 'OTHER';
    formatted_address?: string | null;
  } | null;
  venue_address?: string | null;
  location: string;
  pincode?: string | null;
  guest_count?: number | null;
  budget?: number | null;
  requirements?: string | null;
  contact_name?: string | null;
  contact_phone?: string | null;
  contact_email?: string | null;
  items: ConsolidatedItemInput[];
}

export interface ConsolidatedBookingItem {
  booking_id: string;
  service_id: string | null;
  package_id: string | null;
  item_title: string;
  category_name: string | null;
  image_url: string | null;
  status: string;
  payment_status?: string | null;
  availability_label: string;
  total_amount: string | number;
  advance_amount: string | number | null;
  addon_selections: AddonSelection[];
  customizations: Record<string, unknown> | null;
  address_snapshot?: AddressSnapshot | Record<string, unknown> | null;
  counterparty_name: string | null;
  counterparty_phone: string | null;
  counterparty_email: string | null;
}

export interface ConsolidatedBooking {
  id: string;
  reference_code: string;
  source_mode: string;
  smart_package_key: string | null;
  smart_package_name: string | null;
  event_type: string;
  event_date: string;
  event_time: string | null;
  address_id?: string | null;
  address_snapshot?: AddressSnapshot | Record<string, unknown> | null;
  venue_address: string | null;
  location: string;
  pincode: string | null;
  guest_count: number | null;
  budget: string | number | null;
  requirements: string | null;
  contact_name: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  total_amount: string | number;
  advance_amount: string | number;
  balance_amount: string | number;
  overall_status: string;
  confirmed_count: number;
  total_items: number;
  items: ConsolidatedBookingItem[];
  created_at: string;
}

export interface SmartPackageServiceItem {
  service_id: string;
  title: string;
  slot_label: string;
  category_name: string | null;
  category_slug: string | null;
  customer_price: string | number;
  image_url: string | null;
  whats_included: string[];
}

export interface SmartPackage {
  key: string;
  name: string;
  tagline: string;
  description: string;
  tier: 'essential' | 'classic' | 'royal' | 'vendor_bundle';
  event_type: string;
  recommended_guests: string;
  badge: string;
  package_id: string | null;
  service_ids: string[];
  services: SmartPackageServiceItem[];
  estimated_total: string | number;
  advance_amount: string | number;
  individual_total: string | number;
  savings: string | number;
  vendor_partner_count: number;
}
