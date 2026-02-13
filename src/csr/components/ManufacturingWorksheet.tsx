import { useState } from 'react';
import { X, Save, Printer, Mail, Send, Factory, User, Scissors, Ruler } from 'lucide-react';

interface ManufacturingWorksheetProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  orderId?: string;
}

const ManufacturingWorksheet = ({ isOpen, onClose, customerName = '', orderId = '' }: ManufacturingWorksheetProps) => {
  const [formData, setFormData] = useState({
    name: customerName,
    telephone: '',
    email: '',
    completionDate: '',
    quantity: 1,
    description: '',
    // Measurements - Shirt/Blouse/Jacket
    shoulderAcrossBack: '',
    neck: '',
    epaulet: '',
    bodiceBack: '',
    acrossBack: '',
    bustAround: '',
    lowerBustLine: '',
    bodiceFront: '',
    acrossChest: '',
    shortBodice: '',
    waistAround: '',
    hips: '',
    sleeveLength: '',
    upperArm: '',
    aroundArm: '',
    lowerArm: '',
    wrist: '',
    jacketLength: '',
    blouseLength: '',
    dressLength: '',
    // Measurements - Pant/Skirt
    pantWaist: '',
    pantHip: '',
    pantKnee: '',
    lengthWaistToAnkle: '',
    thigh: '',
    lengthWaistToKnee: '',
    ankle: '',
    // Fitting Notes
    fittingNotes1: '',
    fittingNotes2: '',
    fittingNotes3: '',
    // Signatures & Info
    measurementTakenBy: '',
    printName: '',
    salesRep: '',
    workOrderNumber: orderId,
    date: new Date().toISOString().split('T')[0],
    rushRequired: false,
  });

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const SectionHeader = ({ title, icon: Icon }: { title: string; icon?: any }) => (
    <div className="bg-gray-800 text-white px-4 py-2 flex items-center gap-2 mb-4 print:bg-gray-200 print:text-black print:border-b-2 print:border-black">
      {Icon && <Icon size={18} className="print:hidden" />}
      <h3 className="text-sm font-bold uppercase tracking-widest">{title}</h3>
    </div>
  );

  const SubHeader = ({ title }: { title: string }) => (
    <div className="border-b border-gray-300 pb-1 mb-4 mt-6">
      <h4 className="text-xs font-black text-gray-500 uppercase tracking-tighter">{title}</h4>
    </div>
  );

  const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );

  const Input = (props: React.InputHTMLAttributes<HTMLInputElement> & { required?: boolean }) => (
    <input
      {...props}
      className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded focus:ring-1 focus:ring-black focus:border-black outline-none text-sm transition-all"
    />
  );

  const TextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { required?: boolean }) => (
    <textarea
      {...props}
      className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:ring-1 focus:ring-black focus:border-black outline-none text-sm min-h-[60px]"
    />
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto print:p-0 print:bg-white print:block">
      <div className="bg-white shadow-2xl w-full max-w-5xl flex flex-col my-8 print:my-0 print:shadow-none print:w-full print:max-w-none">
        
        {/* Header - Hidden on print */}
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white print:hidden">
          <div className="flex items-center gap-3">
            <div className="bg-black p-2 rounded">
              <Factory className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Manufacturing Worksheet</h2>
              <p className="text-xs text-gray-500 font-medium">Garment Production & Measurement Records</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
            <X size={28} />
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-10 print:p-6 print:overflow-visible">
          {/* Printable Header */}
          <div className="hidden print:flex justify-between items-end mb-10 border-b-4 border-black pb-4">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter leading-none">Manufacturing Worksheet</h1>
              <p className="text-sm font-bold mt-2 text-gray-700">Production Control & Fitting Log</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase">Work Order: <span className="text-lg">{formData.workOrderNumber || 'N/A'}</span></p>
              <p className="text-xs font-bold uppercase">Date: {formData.date}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column - Core Info */}
            <div className="lg:col-span-4 space-y-8">
              {/* Section 1: Customer Information */}
              <section>
                <SectionHeader title="1. Customer Info" icon={User} />
                <div className="space-y-4">
                  <div>
                    <Label required>Name</Label>
                    <Input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label required>Telephone</Label>
                    <Input 
                      type="tel" 
                      required
                      value={formData.telephone}
                      onChange={e => setFormData({...formData, telephone: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Email Address</Label>
                    <Input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label required>Est. Completion Date</Label>
                    <Input 
                      type="date" 
                      required
                      value={formData.completionDate}
                      onChange={e => setFormData({...formData, completionDate: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Garment Details */}
              <section>
                <SectionHeader title="2. Garment Details" icon={Scissors} />
                <div className="space-y-4">
                  <div>
                    <Label required>Quantity</Label>
                    <Input 
                      type="number" 
                      required
                      min="1"
                      value={formData.quantity}
                      onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
                    />
                  </div>
                  <div>
                    <Label required>Garment Description</Label>
                    <TextArea 
                      required
                      placeholder="Detailed description of style, fabric, and special features..."
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 7: Order Options */}
              <section className="print:hidden">
                <SectionHeader title="7. Options" />
                <label className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer">
                  <span className="text-sm font-bold text-gray-700 uppercase">Rush Required</span>
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                    checked={formData.rushRequired}
                    onChange={e => setFormData({...formData, rushRequired: e.target.checked})}
                  />
                </label>
              </section>
            </div>

            {/* Middle Column - Measurements */}
            <div className="lg:col-span-5 space-y-8">
              <section>
                <SectionHeader title="3. Measurements" icon={Ruler} />
                
                <SubHeader title="Shirt / Blouse / Jacket" />
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {[
                    { label: 'Shoulder Across Back', key: 'shoulderAcrossBack' },
                    { label: 'Neck', key: 'neck' },
                    { label: 'Epaulet', key: 'epaulet' },
                    { label: 'Bodice Back', key: 'bodiceBack' },
                    { label: 'Across Back', key: 'acrossBack' },
                    { label: 'Bust Around', key: 'bustAround' },
                    { label: 'Lower Bust Line', key: 'lowerBustLine' },
                    { label: 'Bodice Front', key: 'bodiceFront' },
                    { label: 'Across Chest', key: 'acrossChest' },
                    { label: 'Short Bodice', key: 'shortBodice' },
                    { label: 'Waist Around', key: 'waistAround' },
                    { label: 'Hips', key: 'hips' },
                    { label: 'Sleeve Length', key: 'sleeveLength' },
                    { label: 'Upper Arm', key: 'upperArm' },
                    { label: 'Around Arm', key: 'aroundArm' },
                    { label: 'Lower Arm', key: 'lowerArm' },
                    { label: 'Wrist', key: 'wrist' },
                    { label: 'Jacket Length', key: 'jacketLength' },
                    { label: 'Blouse Length', key: 'blouseLength' },
                    { label: 'Dress Length', key: 'dressLength' },
                  ].map(field => (
                    <div key={field.key}>
                      <Label>{field.label}</Label>
                      <Input 
                        type="number" 
                        step="0.1"
                        value={(formData as any)[field.key]}
                        onChange={e => setFormData({...formData, [field.key]: e.target.value})}
                      />
                    </div>
                  ))}
                </div>

                <SubHeader title="Pant / Skirt" />
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {[
                    { label: 'Waist', key: 'pantWaist' },
                    { label: 'Hip', key: 'pantHip' },
                    { label: 'Knee', key: 'pantKnee' },
                    { label: 'Length Waist to Ankle', key: 'lengthWaistToAnkle' },
                    { label: 'Thigh', key: 'thigh' },
                    { label: 'Length Waist to Knee', key: 'lengthWaistToKnee' },
                    { label: 'Ankle', key: 'ankle' },
                  ].map(field => (
                    <div key={field.key}>
                      <Label>{field.label}</Label>
                      <Input 
                        type="number" 
                        step="0.1"
                        value={(formData as any)[field.key]}
                        onChange={e => setFormData({...formData, [field.key]: e.target.value})}
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Notes & Policies */}
            <div className="lg:col-span-3 space-y-8">
              {/* Section 4: Fitting Notes */}
              <section>
                <SectionHeader title="4. Fitting Notes" />
                <div className="space-y-4">
                  <div>
                    <Label>1st Fitting Notes</Label>
                    <TextArea 
                      value={formData.fittingNotes1}
                      onChange={e => setFormData({...formData, fittingNotes1: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>2nd Fitting Notes</Label>
                    <TextArea 
                      value={formData.fittingNotes2}
                      onChange={e => setFormData({...formData, fittingNotes2: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>3rd Fitting Notes</Label>
                    <TextArea 
                      value={formData.fittingNotes3}
                      onChange={e => setFormData({...formData, fittingNotes3: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 5 & 6: Admin & Signature */}
              <section className="space-y-6">
                <SectionHeader title="5. Signatures" />
                <div className="space-y-4">
                  <div className="border-b-2 border-gray-200 pb-1">
                    <Label required>Customer Signature</Label>
                    <div className="h-12"></div>
                  </div>
                  <div>
                    <Label>Measurement Taken By</Label>
                    <Input 
                      value={formData.measurementTakenBy}
                      onChange={e => setFormData({...formData, measurementTakenBy: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Print Name</Label>
                    <Input 
                      value={formData.printName}
                      onChange={e => setFormData({...formData, printName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Sales Representative</Label>
                    <Input 
                      value={formData.salesRep}
                      onChange={e => setFormData({...formData, salesRep: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <SectionHeader title="6. Work Order" />
                  <div>
                    <Label>Work Order / Transaction #</Label>
                    <Input 
                      value={formData.workOrderNumber}
                      onChange={e => setFormData({...formData, workOrderNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Date</Label>
                    <Input 
                      type="date" 
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 8: Policies */}
              <section className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                <h4 className="text-[10px] font-black uppercase mb-4 text-gray-800 tracking-widest">Production Policies</h4>
                <ul className="space-y-3 text-[9px] leading-relaxed text-gray-600 font-bold uppercase list-disc pl-4">
                  <li>Production begins only after fabric and style confirmation with approved signature.</li>
                  <li>No changes to style or fabric once production starts.</li>
                  <li>Production timeline excludes weekends and holidays.</li>
                  <li>Measurements taken in-house remain company property.</li>
                  <li>Changes or cancellations after fabric is cut will result in additional charges.</li>
                  <li>Rush orders must be paid in full before production begins.</li>
                  <li>Pickup time is after 3pm unless otherwise stated.</li>
                </ul>
              </section>
            </div>
          </div>
        </div>

        {/* Footer Actions - Hidden on print */}
        <div className="px-10 py-6 border-t border-gray-200 bg-white flex flex-wrap justify-end gap-4 print:hidden">
          <button className="px-6 py-2.5 text-sm font-black uppercase tracking-widest text-gray-600 bg-white border-2 border-gray-200 hover:border-black hover:text-black transition-all">
            Save Draft
          </button>
          <button className="px-6 py-2.5 text-sm font-black uppercase tracking-widest text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all">
            Email Copy
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-white bg-gray-800 hover:bg-black transition-all"
          >
            <Printer size={18} />
            Save & Print
          </button>
          <button className="flex items-center gap-2 px-10 py-2.5 text-sm font-black uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xl">
            <Send size={18} />
            Submit Worksheet
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingWorksheet;
