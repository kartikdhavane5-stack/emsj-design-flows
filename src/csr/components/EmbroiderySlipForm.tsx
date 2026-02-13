import { useState } from 'react';
import { X, Save, Printer, Mail, Send, CheckCircle2 } from 'lucide-react';

interface EmbroiderySlipFormProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  customerName?: string;
}

const EmbroiderySlipForm = ({ isOpen, onClose, orderId = '', customerName = '' }: EmbroiderySlipFormProps) => {
  const [formData, setFormData] = useState({
    orderNumber: orderId,
    collectionDate: '',
    name: customerName,
    telephone: '',
    email: '',
    design1Name: '',
    design1Placement: '',
    design2Name: '',
    design2Placement: '',
    design3Name: '',
    design3Placement: '',
    garmentDetails: '',
    placementMarked: false,
    threadColor: '',
    fontStyle: '',
    notes: '',
    setupRequired: false,
    editDesignRequired: false,
    rushRequired: false,
    employeeSignatureDate: new Date().toISOString().split('T')[0],
  });

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <div className="bg-gray-100 px-4 py-2 border-y border-gray-200 mb-4">
      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">{title}</h3>
    </div>
  );

  const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );

  const Input = (props: React.InputHTMLAttributes<HTMLInputElement> & { required?: boolean }) => (
    <input
      {...props}
      className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
    />
  );

  const TextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { required?: boolean }) => (
    <textarea
      {...props}
      className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm min-h-[80px]"
    />
  );

  const Toggle = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (val: boolean) => void }) => (
    <label className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div 
        className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}
        onClick={() => onChange(!checked)}
      >
        <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
      </div>
    </label>
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto print:p-0 print:bg-white print:block">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl flex flex-col my-8 print:my-0 print:shadow-none print:w-full print:max-w-none">
        
        {/* Header - Hidden on print */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 print:hidden">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <CheckCircle2 className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Embroidery Slip Form</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-8 print:p-4 print:overflow-visible">
          {/* Printable Header */}
          <div className="hidden print:block text-center mb-8 border-b-2 border-black pb-4">
            <h1 className="text-3xl font-black uppercase tracking-tighter">Embroidery Slip Form</h1>
            <p className="text-sm text-gray-600 mt-1 italic">Professional Garment Customization Services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column */}
            <div className="space-y-6">
              {/* Section 1: Order Information */}
              <section>
                <SectionHeader title="1. Order Information" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Order #</Label>
                    <Input 
                      type="text" 
                      value={formData.orderNumber}
                      onChange={e => setFormData({...formData, orderNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Est. Collection Date</Label>
                    <Input 
                      type="date" 
                      value={formData.collectionDate}
                      onChange={e => setFormData({...formData, collectionDate: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Customer Details */}
              <section>
                <SectionHeader title="2. Customer Details" />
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
                  <div className="grid grid-cols-2 gap-4">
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
                  </div>
                </div>
              </section>

              {/* Section 3: Design Details */}
              <section>
                <SectionHeader title="3. Design Details" />
                <div className="space-y-4">
                  {[1, 2, 3].map(num => (
                    <div key={num} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Design {num}</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Design Name ({num})</Label>
                          <Input 
                            type="text" 
                            value={(formData as any)[`design${num}Name`]}
                            onChange={e => setFormData({...formData, [`design${num}Name`]: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label>Placement ({num})</Label>
                          <Input 
                            type="text" 
                            value={(formData as any)[`design${num}Placement`]}
                            onChange={e => setFormData({...formData, [`design${num}Placement`]: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4 & 5 */}
              <section className="grid grid-cols-1 gap-6">
                <div>
                  <SectionHeader title="4. Garment Details" />
                  <Label required>Garment Type & Quantity</Label>
                  <TextArea 
                    required
                    placeholder="e.g. 5x Navy Blue Hoodies, XL"
                    value={formData.garmentDetails}
                    onChange={e => setFormData({...formData, garmentDetails: e.target.value})}
                  />
                </div>
                <div>
                  <SectionHeader title="5. Placement Instruction" />
                  <label className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600"
                      checked={formData.placementMarked}
                      onChange={e => setFormData({...formData, placementMarked: e.target.checked})}
                    />
                    <span className="text-sm text-yellow-800 font-medium">
                      Placement marked clearly with X <span className="text-red-600">*</span>
                    </span>
                  </label>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Section 6: Customization */}
              <section>
                <SectionHeader title="6. Customization Details" />
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Thread Color</Label>
                      <Input 
                        type="text" 
                        value={formData.threadColor}
                        onChange={e => setFormData({...formData, threadColor: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Font Style</Label>
                      <Input 
                        type="text" 
                        value={formData.fontStyle}
                        onChange={e => setFormData({...formData, fontStyle: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Additional Notes</Label>
                    <TextArea 
                      placeholder="Any specific requests or constraints..."
                      value={formData.notes}
                      onChange={e => setFormData({...formData, notes: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Section 7: Order Options */}
              <section>
                <SectionHeader title="7. Order Options" />
                <div className="space-y-3">
                  <Toggle 
                    label="Setup Required" 
                    checked={formData.setupRequired} 
                    onChange={val => setFormData({...formData, setupRequired: val})}
                  />
                  <Toggle 
                    label="Edit Design Required" 
                    checked={formData.editDesignRequired} 
                    onChange={val => setFormData({...formData, editDesignRequired: val})}
                  />
                  <Toggle 
                    label="Rush Required" 
                    checked={formData.rushRequired} 
                    onChange={val => setFormData({...formData, rushRequired: val})}
                  />
                </div>
              </section>

              {/* Section 8: Signature Section */}
              <section>
                <SectionHeader title="8. Signatures" />
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-b-2 border-gray-300 pt-8">
                      <Label>Employee Signature</Label>
                    </div>
                    <div>
                      <Label>Date</Label>
                      <Input 
                        type="date" 
                        value={formData.employeeSignatureDate}
                        onChange={e => setFormData({...formData, employeeSignatureDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="border-b-2 border-gray-300 pt-12">
                    <Label required>Customer Signature</Label>
                  </div>
                </div>
              </section>

              {/* Section 9: Information Display */}
              <section className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <SectionHeader title="9. Terms & Policies" />
                <div className="space-y-4 text-[10px] leading-relaxed text-gray-600 uppercase font-medium">
                  <div>
                    <span className="font-bold text-gray-800">Setup Time Policy:</span> Estimated setup time is 24–48 hours for digital samples and 72 hours for physical samples, excluding weekends and holidays.
                  </div>
                  <div>
                    <span className="font-bold text-gray-800">Additional Sample Charges:</span> Up to 2 samples are free. Additional samples are $10 per sample.
                  </div>
                  <div>
                    <span className="font-bold text-gray-800">Setup Ownership Policy:</span> Setup charges are for labour and exclusive rights only. All setup files remain property of the company.
                  </div>
                  <div>
                    <span className="font-bold text-gray-800">Edit Design Policy:</span> Edits to existing logos incur a minimum charge of $35.
                  </div>
                  <div>
                    <span className="font-bold text-gray-800">Rush Payment Policy:</span> Rush orders must be paid in full before production begins.
                  </div>
                  <div>
                    <span className="font-bold text-gray-800">Pickup Policy:</span> Pickup time is after 3pm on the indicated collection date.
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Footer Actions - Hidden on print */}
        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50 flex flex-wrap justify-end gap-3 print:hidden">
          <button 
            className="flex items-center gap-2 px-4 py-2 text-gray-700 font-bold bg-white border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all"
          >
            <Save size={18} />
            Save Draft
          </button>
          <button 
            className="flex items-center gap-2 px-4 py-2 text-blue-700 font-bold bg-blue-50 border-2 border-blue-200 rounded-lg hover:bg-blue-100 transition-all"
          >
            <Mail size={18} />
            Email Copy
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 text-emerald-700 font-bold bg-emerald-50 border-2 border-emerald-200 rounded-lg hover:bg-emerald-100 transition-all"
          >
            <Printer size={18} />
            Save & Print
          </button>
          <button 
            className="flex items-center gap-2 px-8 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
          >
            <Send size={18} />
            Submit Form
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmbroiderySlipForm;
