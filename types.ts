
export interface BookingSlot {
  date: Date;
  isAvailable: boolean;
  remainingMenus: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum BookingStatus {
  AVAILABLE = 'available',
  FULL = 'full',
  PAST = 'past'
}
