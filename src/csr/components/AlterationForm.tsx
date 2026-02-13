import React, { useState } from 'react';
import { X, Save, Send, Printer, Check, Calendar, User, Phone, Mail, FileText, PenTool, Hash, Clock, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

interface AlterationFormProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  customerName?: string;
  productName?: string;
}

const AlterationForm = ({ isOpen, onClose, orderId, customerName, productName }: AlterationFormProps) => {
  const [formData, setFormData] = useState({
    // Section 1: Customer Details
    fullName: customerName || '',
    telephone: '',
    email: '',
    estimatedCompletionDate: '',
    
    // Section 2: Garment Information
    garmentType: productName || '',
    quantity: 1,
    alterationDescription: '',
    
    // Section 3: Staff Use
    measurementTakenBy: '',
    csrStaff: 'Staff 1',
    
    // Section 4: Authorization
    customerSignature: '',
    customerPrintName: '',
    
    // Section 5: Work Order Details
    workOrderNumber: `WO-${Math.floor(10000 + Math.random() * 90000)}`,
    workOrderDate: new Date().toISOString().split('T')[0],
    garmentName: productName || '',
    estimatedPickUpDate: '',
    assignedStaff: 'Staff 1',
    
    // Section 6: Fitting Tracker
    fittings: [
      { date: '', notes: '', printName: '', salesRep: '' }, // 1st
      { date: '', notes: '', printName: '', salesRep: '' }, // 2nd
      { date: '', notes: '', printName: '', salesRep: '' }, // 3rd
    ],
    
    // Section 7: Order Options
    rushRequired: false,
    
    // Section 8: Policy Agreement
    agreedToPolicy: false
  });

  if (!isOpen) return null;

  const SectionHeader = ({ title, number }: { title: string, number: string }) => (
    <div className="flex items-center gap-3 mb-6 mt-8 first:mt-0">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm">
        {number}
      </div>
      <h3 className="text-lg font-bold text-gray-900 tracking-tight uppercase border-b-2 border-blue-100 flex-1 pb-1">
        {title}
      </h3>
    </div>
  );

  const Label = ({ children, required }: { children: React.ReactNode, required?: boolean }) => (
    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );

  const Input = (props: React.InputHTMLAttributes<HTMLInputElement> & { required?: boolean, label: string, icon?: React.ReactNode }) => (
    <div className="w-full">
      <Label required={props.required}>{props.label}</Label>
      <div className="relative">
        {props.icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{props.icon}</div>}
        <input 
          {...props}
          className={clsx(
            "w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-transparent",
            props.icon ? "pl-10" : "pl-4"
          )}
        />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8 flex flex-col animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="sticky top-0 z-10 px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white/95 backdrop-blur rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">ALTERATIONS WORK ORDER FORM</h2>
            <p className="text-sm text-gray-500 font-medium">Please complete all required fields for processing.</p>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto px-8 py-10 space-y-12">
          
          {/* Section 1: Customer Details */}
          <section>
            <SectionHeader number="1" title="Customer Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Full Name" 
                required 
                placeholder="e.g. John Doe" 
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
                icon={<User size={18} />}
              />
              <Input 
                label="Telephone" 
                required 
                type="tel" 
                placeholder="+1 (555) 000-0000"
                value={formData.telephone}
                onChange={e => setFormData({...formData, telephone: e.target.value})}
                icon={<Phone size={18} />}
              />
              <Input 
                label="Email Address" 
                type="email" 
                placeholder="john@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                icon={<Mail size={18} />}
              />
              <Input 
                label="Estimated Completion Date" 
                required 
                type="date"
                value={formData.estimatedCompletionDate}
                onChange={e => setFormData({...formData, estimatedCompletionDate: e.target.value})}
                icon={<Calendar size={18} />}
              />
            </div>
          </section>

          {/* Section 2: Garment Information */}
          <section>
            <SectionHeader number="2" title="Garment Information" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="md:col-span-2">
                <Label required>Garment Type</Label>
                <select 
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.garmentType}
                  onChange={e => setFormData({...formData, garmentType: e.target.value})}
                >
                  <option>Shirt</option>
                  <option>Suit</option>
                  <option>Dress</option>
                  <option>Trousers</option>
                  <option>Jacket</option>
                  <option>Skirt</option>
                  <option>Other</option>
                </select>
              </div>
              <Input 
                label="Quantity" 
                required 
                type="number" 
                min="1"
                value={formData.quantity}
                onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
              />
            </div>
            <div>
              <Label required>Alteration Description</Label>
              <textarea 
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
                placeholder="Describe the alterations needed in detail..."
                value={formData.alterationDescription}
                onChange={e => setFormData({...formData, alterationDescription: e.target.value})}
              />
            </div>
          </section>

          {/* Section 3: Staff Use */}
          <section>
            <SectionHeader number="3" title="Staff Use" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Measurement Taken By" 
                placeholder="Staff name"
                value={formData.measurementTakenBy}
                onChange={e => setFormData({...formData, measurementTakenBy: e.target.value})}
              />
              <div>
                <Label>CSR</Label>
                <select 
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.csrStaff}
                  onChange={e => setFormData({...formData, csrStaff: e.target.value})}
                >
                  <option>Staff 1</option>
                  <option>Staff 2</option>
                  <option>Staff 3</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 4: Authorization */}
          <section>
            <SectionHeader number="4" title="Authorization" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <Label required>Customer Signature</Label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl h-40 bg-gray-50 flex flex-col items-center justify-center cursor-crosshair group hover:border-blue-300 transition-colors">
                  <PenTool className="text-gray-300 group-hover:text-blue-400 transition-colors" size={32} />
                  <span className="text-xs text-gray-400 mt-2 font-medium">Sign here (Touch or Mouse)</span>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                <Input 
                  label="Customer Print Name" 
                  required 
                  placeholder="Type name here"
                  value={formData.customerPrintName}
                  onChange={e => setFormData({...formData, customerPrintName: e.target.value})}
                />
              </div>
            </div>
          </section>

          {/* Section 5: Work Order Details */}
          <section className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100">
            <SectionHeader number="5" title="Work Order Details" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input 
                label="Work Order #" 
                readOnly 
                className="bg-gray-100 font-mono text-blue-700"
                value={formData.workOrderNumber}
                icon={<Hash size={18} />}
              />
              <Input 
                label="Work Order Date" 
                type="date" 
                readOnly
                value={formData.workOrderDate}
              />
              <Input 
                label="Garment Name" 
                placeholder="Product name"
                value={formData.garmentName}
                onChange={e => setFormData({...formData, garmentName: e.target.value})}
              />
              <Input 
                label="Estimated Pick-Up Date" 
                type="date"
                value={formData.estimatedPickUpDate}
                onChange={e => setFormData({...formData, estimatedPickUpDate: e.target.value})}
              />
              <div className="md:col-span-2">
                <Label>CSR (Assigned Staff)</Label>
                <select 
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.assignedStaff}
                  onChange={e => setFormData({...formData, assignedStaff: e.target.value})}
                >
                  <option>Staff 1</option>
                  <option>Staff 2</option>
                  <option>Staff 3</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 6: Fitting Tracker */}
          <section>
            <SectionHeader number="6" title="Fitting Tracker" />
            <div className="space-y-8">
              {[1, 2, 3].map((fitting, idx) => (
                <div key={idx} className="p-6 border border-gray-100 rounded-xl bg-white shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                    {fitting}{fitting === 1 ? 'st' : fitting === 2 ? 'nd' : 'rd'} Fitting
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="lg:col-span-1">
                      <Label>{fitting}{fitting === 1 ? 'st' : fitting === 2 ? 'nd' : 'rd'} Fitting Date</Label>
                      <input 
                        type="date" 
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        value={formData.fittings[idx].date}
                        onChange={e => {
                          const newFittings = [...formData.fittings];
                          newFittings[idx].date = e.target.value;
                          setFormData({...formData, fittings: newFittings});
                        }}
                      />
                    </div>
                    <div className="lg:col-span-3">
                      <Label>{fitting}{fitting === 1 ? 'st' : fitting === 2 ? 'nd' : 'rd'} Fitting Notes</Label>
                      <textarea 
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm min-h-[60px]"
                        placeholder="Add notes..."
                        value={formData.fittings[idx].notes}
                        onChange={e => {
                          const newFittings = [...formData.fittings];
                          newFittings[idx].notes = e.target.value;
                          setFormData({...formData, fittings: newFittings});
                        }}
                      />
                    </div>
                    <div className="lg:col-span-2">
                      <Label>Customer Print Name</Label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        value={formData.fittings[idx].printName}
                        onChange={e => {
                          const newFittings = [...formData.fittings];
                          newFittings[idx].printName = e.target.value;
                          setFormData({...formData, fittings: newFittings});
                        }}
                      />
                    </div>
                    <div className="lg:col-span-2">
                      <Label>Sales Representative</Label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        value={formData.fittings[idx].salesRep}
                        onChange={e => {
                          const newFittings = [...formData.fittings];
                          newFittings[idx].salesRep = e.target.value;
                          setFormData({...formData, fittings: newFittings});
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7: Order Options */}
          <section>
            <SectionHeader number="7" title="Order Options" />
            <div className="flex items-center justify-between p-6 border border-orange-100 rounded-xl bg-orange-50/30">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Rush Required</h4>
                  <p className="text-sm text-gray-500">Expedite this order for an additional fee.</p>
                </div>
              </div>
              <button 
                onClick={() => setFormData({...formData, rushRequired: !formData.rushRequired})}
                className={clsx(
                  "relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2",
                  formData.rushRequired ? "bg-orange-600" : "bg-gray-300"
                )}
              >
                <span className={clsx(
                  "inline-block h-5 w-5 transform rounded-full bg-white transition-transform",
                  formData.rushRequired ? "translate-x-6" : "translate-x-1"
                )} />
              </button>
            </div>
          </section>

          {/* Section 8: Policy Agreement */}
          <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <SectionHeader number="8" title="Policy Agreement" />
            <div className="mb-6">
              <Label>Production & Cancellation Policy</Label>
              <div className="p-5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 leading-relaxed max-h-48 overflow-y-auto font-medium shadow-inner">
                Production time does not begin until all alterations are confirmed with approved signature. 
                Timeline excludes weekends and holidays. Changes after alteration completion will incur 
                additional charges. 10% cancellation fee applies. 24–48 hour cancellation notice required. 
                Rush orders must be paid in full before production begins.
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={clsx(
                "w-6 h-6 rounded border-2 flex items-center justify-center transition-all",
                formData.agreedToPolicy ? "bg-blue-600 border-blue-600" : "bg-white border-gray-300 group-hover:border-blue-400"
              )}>
                {formData.agreedToPolicy && <Check size={16} className="text-white" />}
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={formData.agreedToPolicy}
                  onChange={() => setFormData({...formData, agreedToPolicy: !formData.agreedToPolicy})}
                />
              </div>
              <span className="text-sm font-bold text-gray-800">I agree to the production & cancellation terms <span className="text-red-500">*</span></span>
            </label>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 z-10 px-8 py-6 border-t border-gray-100 bg-white/95 backdrop-blur flex flex-wrap justify-end gap-3 rounded-b-2xl">
          <button className="flex items-center gap-2 px-5 py-2.5 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-all">
            <Save size={20} />
            Save
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-blue-600 font-bold hover:bg-blue-50 border-2 border-blue-600/10 rounded-xl transition-all">
            <Printer size={20} />
            Save & Print
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-blue-600 font-bold hover:bg-blue-50 border-2 border-blue-600/10 rounded-xl transition-all">
            <Send size={20} />
            Send Email Copy
          </button>
          <button 
            disabled={!formData.agreedToPolicy}
            className={clsx(
              "flex items-center gap-2 px-8 py-2.5 text-white font-bold rounded-xl shadow-lg transition-all",
              formData.agreedToPolicy ? "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200" : "bg-gray-400 cursor-not-allowed"
            )}
          >
            Submit Work Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlterationForm;
