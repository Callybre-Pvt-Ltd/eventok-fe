export type {
  AddressType,
  CustomerAddress,
  AddressSnapshot,
  CustomerAddressPayload,
} from './address';
export type { User, UserRole, Session, VendorStatus } from './user';
export type {
  Category,
  PublicVendor,
  VendorPrivate,
  PortfolioMedia,
} from './vendor';
export type {
  AddonSelection,
  AvailabilityCheckStatus,
  Booking,
  BookingPage,
  BookingRequest,
  BookingStatus,
  ConsolidatedAvailabilityCheck,
  ConsolidatedBooking,
  ConsolidatedBookingCreatePayload,
  ConsolidatedBookingItem,
  ConsolidatedItemAddonInput,
  ConsolidatedItemInput,
  ConsolidatedPreviewRequest,
  ConsolidatedPreviewResponse,
  SmartPackage,
  SmartPackageServiceItem,
} from './booking';
export type { Review } from './review';
export type { ChatThread, Message } from './chat';
export type { Payment, Invoice, PaymentStatus, PaymentType } from './payment';
export type { Notification } from './notification';
export type { ServicePackage } from './servicePackage';

export interface ServiceResponse<T> {
  data: T | null;
  error: string | null;
}
