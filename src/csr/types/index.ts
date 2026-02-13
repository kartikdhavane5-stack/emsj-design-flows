export type OrderType = 'Standard' | 'TryBeforeBuy' | 'Customized' | 'Embroidery';

export type StageStatus = 'Pending' | 'InProgress' | 'Completed' | 'Failed';

export type StageName = 
  | 'New Order'
  | 'Assigned'
  | 'Trial Session'
  | 'Alteration'
  | 'Design Approval'
  | 'Embroidery'
  | 'Manufacturing'
  | 'QC'
  | 'Warehouse'
  | 'Packaging'
  | 'Dispatch'
  | 'Delivered';

export interface Stage {
  name: StageName;
  status: StageStatus;
  date?: string;
  completedAt?: string;
  assignedTo?: string;
  addons?: string[];
  notes?: string;
}

export interface Order {
  id: string;
  customerName: string;
  schoolName?: string;
  type: OrderType;
  quantity: number;
  stages: Stage[];
  currentStage: StageName;
  status: 'Active' | 'Completed' | 'Cancelled' | 'Hold';
  isEscalated: boolean;
  escalationReason?: string;
  createdAt: string;
  deliveryMethod: 'Store Pickup' | 'Mail' | 'Driver';
  notes?: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  type: OrderType;
  addons?: string[];
  stages: Stage[];
  currentStage: StageName;
}
