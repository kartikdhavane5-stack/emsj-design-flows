import { Order, Stage, StageName, OrderType, OrderItem } from '../types/index';

export const createStages = (type: OrderType, currentStage: StageName): Stage[] => {
  const baseStage = (name: StageName): Stage => ({ name, status: 'Pending' });
  
  let stages: Stage[] = [];

  const commonEndStages: Stage[] = [
    baseStage('Warehouse'),
    baseStage('Packaging'),
    baseStage('Dispatch'),
    baseStage('Delivered')
  ];

  if (type === 'Standard') {
    stages = [
      baseStage('New Order'),
      baseStage('Assigned'),
      ...commonEndStages
    ];
  } else if (type === 'TryBeforeBuy') {
    stages = [
      baseStage('New Order'),
      baseStage('Assigned'),
      baseStage('Trial Session'),
      baseStage('Alteration'),
      baseStage('Manufacturing'),
      ...commonEndStages
    ];
  } else {
    stages = [
      baseStage('New Order'),
      baseStage('Assigned'),
      baseStage('Design Approval'),
      baseStage('Embroidery'),
      baseStage('Manufacturing'),
      baseStage('QC'),
      ...commonEndStages
    ];
  }

  // Set status based on currentStage (simplified logic for mock data)
  let foundCurrent = false;
  return stages.map(stage => {
    if (stage.name === currentStage) {
      foundCurrent = true;
      return { ...stage, status: 'InProgress' };
    }
    if (!foundCurrent) {
      return { ...stage, status: 'Completed', completedAt: '2023-10-25' };
    }
    return stage;
  });
};

const createItem = (id: string, name: string, type: OrderType, currentStage: StageName, quantity: number, addons: string[] = []): OrderItem => {
  return {
    id,
    name,
    type,
    quantity,
    addons,
    currentStage,
    stages: createStages(type, currentStage)
  };
};

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Alice Johnson',
    schoolName: 'Greenwood High',
    type: 'Standard',
    quantity: 3,
    currentStage: 'New Order',
    stages: createStages('Standard', 'New Order'),
    status: 'Active',
    isEscalated: false,
    createdAt: '2023-10-26',
    deliveryMethod: 'Store Pickup',
    items: [
        createItem('ITM-001-1', 'School Blazer', 'Standard', 'New Order', 2),
        createItem('ITM-001-2', 'PE Kit', 'Standard', 'New Order', 1)
    ]
  },
  {
    id: 'ORD-002',
    customerName: 'Bob Smith',
    schoolName: 'City International',
    type: 'TryBeforeBuy',
    quantity: 2,
    currentStage: 'Trial Session',
    stages: createStages('TryBeforeBuy', 'Trial Session'),
    status: 'Active',
    isEscalated: false,
    createdAt: '2023-10-24',
    deliveryMethod: 'Driver',
    items: [
        createItem('ITM-002-1', 'Sports Kit', 'TryBeforeBuy', 'Trial Session', 1),
        createItem('ITM-002-2', 'Formal Shirt', 'Standard', 'Manufacturing', 1)
    ]
  },
  {
    id: 'ORD-003',
    customerName: 'Charlie Brown',
    type: 'Customized',
    quantity: 50,
    currentStage: 'Design Approval',
    stages: createStages('Customized', 'Design Approval'),
    status: 'Active',
    isEscalated: false,
    createdAt: '2023-10-20',
    deliveryMethod: 'Mail',
    items: [
        createItem('ITM-003-1', 'Custom T-Shirts', 'Customized', 'Design Approval', 50, ['Logo Printing'])
    ]
  },
  {
    id: 'ORD-004',
    customerName: 'David Lee',
    type: 'Embroidery',
    quantity: 5,
    currentStage: 'QC',
    stages: createStages('Embroidery', 'QC').map(s => s.name === 'QC' ? { ...s, status: 'Failed' } : s),
    status: 'Active',
    isEscalated: true,
    escalationReason: 'QC Failure - Thread issue',
    createdAt: '2023-10-18',
    deliveryMethod: 'Store Pickup',
    items: [
        createItem('ITM-004-1', 'Caps', 'Embroidery', 'QC', 5)
    ]
  },
  {
    id: 'ORD-005',
    customerName: 'Eva Green',
    type: 'Standard',
    quantity: 1,
    currentStage: 'Delivered',
    stages: createStages('Standard', 'Delivered').map(s => ({ ...s, status: 'Completed' })),
    status: 'Completed',
    isEscalated: false,
    createdAt: '2023-10-15',
    deliveryMethod: 'Mail',
    items: [
        createItem('ITM-005-1', 'Backpack', 'Standard', 'Delivered', 1)
    ]
  }
];
