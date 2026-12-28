export type UserRole = 'super_admin' | 'admin' | 'vendor' | 'customer';

export type VendorStatus = 'pending' | 'under_review' | 'approved' | 'rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  phoneVerified?: boolean;
  phoneVerifiedAt?: string | null;
  role: UserRole;
  city: string;
  avatar?: string;
  vendorStatus?: VendorStatus;
  vendorId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Session {
  user: User;
}
