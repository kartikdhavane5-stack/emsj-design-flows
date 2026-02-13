import { useState } from 'react';
import { Save, Printer, Send, PenTool, Hash, Clock, User, Phone, Mail, Calendar, Check, AlertCircle } from 'lucide-react';
import Modal from '../ui/Modal';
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
        workOrderNumber: orderId || `WO-${Math.floor(10000 + Math.random() * 90000)}`,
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

    const SectionHeader = ({ title, number }: { title: string, number: string }) => (
        <div className="flex items-center gap-3 mb-4 mt-8 first:mt-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm shrink-0">
                {number}
            </div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight uppercase border-b border-gray-200 flex-1 pb-1">
                {title}
            </h3>
        </div>
    );

    const Label = ({ children, required }: { children: React.ReactNode, required?: boolean }) => (
        <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide text-xs">
            {children} {required && <span className="text-red-500">*</span>}
        </label>
    );

    const Input = (props: React.InputHTMLAttributes<HTMLInputElement> & { required?: boolean, label: string, icon?: React.ReactNode, rightIcon?: React.ReactNode, containerClass?: string }) => (
        <div className={clsx("w-full", props.containerClass)}>
            <Label required={props.required}>{props.label}</Label>
            <div className="relative">
                {props.icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{props.icon}</div>}
                <input
                    {...props}
                    className={clsx(
                        "w-full h-11 px-4 bg-white border border-gray-200 rounded-lg outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",
                        props.icon ? "pl-10" : "pl-4",
                        props.rightIcon ? "pr-10" : "pr-4",
                        props.className
                    )}
                />
                {props.rightIcon && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{props.rightIcon}</div>}
            </div>
        </div>
    );

    const FooterActions = (
        <>
            <button className="flex items-center gap-2 h-11 px-5 text-gray-600 font-bold hover:bg-gray-100 rounded-lg transition-all">
                <Save size={20} />
                Save
            </button>
            <button className="flex items-center gap-2 h-11 px-5 text-blue-600 font-bold hover:bg-blue-50 border-2 border-blue-600/10 rounded-lg transition-all">
                <Printer size={20} />
                Save & Print
            </button>
            <button className="flex items-center gap-2 h-11 px-5 text-blue-600 font-bold hover:bg-blue-50 border-2 border-blue-600/10 rounded-lg transition-all">
                <Send size={20} />
                Email Copy
            </button>
            <button
                disabled={!formData.agreedToPolicy}
                className={clsx(
                    "flex items-center gap-2 h-11 px-8 text-white font-bold rounded-lg shadow-lg transition-all",
                    formData.agreedToPolicy ? "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200" : "bg-gray-400 cursor-not-allowed"
                )}
            >
                Submit Work Order
            </button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Alterations Work Order Form"
            orderNumber={formData.workOrderNumber}
            footerActions={FooterActions}
        >
            <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 mb-6 flex items-start gap-3">
                <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-blue-800">Please complete all required fields for processing. Ensure measurements are accurate before submission.</p>
            </div>

            <div className="space-y-8">
                {/* Section 1: Customer Details */}
                <section>
                    <SectionHeader number="1" title="Customer Details" />
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="border-t border-gray-200 mb-4" />
                        <div className="grid grid-cols-12 gap-4">
                            <Input
                                label="Full Name"
                                required
                                placeholder="e.g. John Doe"
                                value={formData.fullName}
                                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                                icon={<User size={18} />}
                                containerClass="col-span-12 md:col-span-6"
                            />
                            <Input
                                label="Telephone"
                                required
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                value={formData.telephone}
                                onChange={e => setFormData({ ...formData, telephone: e.target.value })}
                                icon={<Phone size={18} />}
                                containerClass="col-span-12 md:col-span-6"
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                icon={<Mail size={18} />}
                                containerClass="col-span-12 md:col-span-6"
                            />
                            <Input
                                label="Estimated Completion Date"
                                required
                                type="date"
                                value={formData.estimatedCompletionDate}
                                onChange={e => setFormData({ ...formData, estimatedCompletionDate: e.target.value })}
                                rightIcon={<Calendar size={18} />}
                                containerClass="col-span-12 md:col-span-6"
                            />
                        </div>
                    </div>
                </section>

                {/* Section 2: Garment Information & Staff Use */}
                <div className="grid grid-cols-12 gap-8">
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm h-full col-span-12 md:col-span-6">
                        <SectionHeader number="2" title="Garment Information" />
                        <div className="border-t border-gray-200 mb-4" />
                        <div className="space-y-4">
                            <div className="grid grid-cols-12 gap-4">
                                <div className="col-span-12 md:col-span-8">
                                    <Label required>Garment Type</Label>
                                    <div className="relative">
                                        <select
                                            className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm pr-10"
                                            value={formData.garmentType}
                                            onChange={e => setFormData({ ...formData, garmentType: e.target.value })}
                                        >
                                            <option>Shirt</option>
                                            <option>Suit</option>
                                            <option>Dress</option>
                                            <option>Trousers</option>
                                            <option>Jacket</option>
                                            <option>Skirt</option>
                                            <option>Other</option>
                                        </select>
                                        <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"></path></svg>
                                    </div>
                                </div>
                                <Input
                                    label="Quantity"
                                    required
                                    type="number"
                                    min="1"
                                    value={formData.quantity}
                                    onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                                    containerClass="col-span-12 md:col-span-4"
                                />
                            </div>
                            <div className="grid grid-cols-12">
                                <Label required>Alteration Description</Label>
                                <textarea
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] text-sm resize-y"
                                    placeholder="Describe the alterations needed in detail..."
                                    value={formData.alterationDescription}
                                    onChange={e => setFormData({ ...formData, alterationDescription: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm h-full col-span-12 md:col-span-6">
                        <SectionHeader number="3" title="Staff Use" />
                        <div className="border-t border-gray-200 mb-4" />
                        <div className="space-y-4">
                            <Input
                                label="Measurement Taken By"
                                placeholder="Staff name"
                                value={formData.measurementTakenBy}
                                onChange={e => setFormData({ ...formData, measurementTakenBy: e.target.value })}
                            />
                            <div className="grid grid-cols-12">
                                <Label>CSR</Label>
                                <div className="relative w-full">
                                    <select
                                        className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm pr-10"
                                        value={formData.csrStaff}
                                        onChange={e => setFormData({ ...formData, csrStaff: e.target.value })}
                                    >
                                        <option>Staff 1</option>
                                        <option>Staff 2</option>
                                        <option>Staff 3</option>
                                    </select>
                                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"></path></svg>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Section 5: Work Order Details */}
                <section className="bg-blue-50/30 p-5 rounded-xl border border-blue-100">
                    <SectionHeader number="4" title="Work Order Details" />
                    <div className="border-t border-gray-200 mb-4" />
                    <div className="grid grid-cols-12 gap-4">
                        <Input
                            label="Work Order #"
                            readOnly
                            className="bg-gray-100 font-mono text-blue-700"
                            value={formData.workOrderNumber}
                            icon={<Hash size={18} />}
                            containerClass="col-span-12 md:col-span-4"
                        />
                        <Input
                            label="Work Order Date"
                            type="date"
                            readOnly
                            value={formData.workOrderDate}
                            rightIcon={<Calendar size={18} />}
                            containerClass="col-span-12 md:col-span-4"
                        />
                        <Input
                            label="Estimated Pick-Up Date"
                            type="date"
                            value={formData.estimatedPickUpDate}
                            onChange={e => setFormData({ ...formData, estimatedPickUpDate: e.target.value })}
                            rightIcon={<Calendar size={18} />}
                            containerClass="col-span-12 md:col-span-4"
                        />
                    </div>
                </section>

                {/* Section 6: Fitting Tracker */}
                <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <SectionHeader number="5" title="Fitting Tracker" />
                    <div className="space-y-6">
                        {formData.fittings.map((fitting, idx) => (
                            <div key={idx} className="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                                <h4 className="font-bold text-gray-800 mb-3 text-sm flex items-center gap-2">
                                    <div className="w-1.5 h-4 bg-blue-600 rounded-full"></div>
                                    {idx + 1}{idx === 0 ? 'st' : idx === 1 ? 'nd' : 'rd'} Fitting
                                </h4>
                                <div className="grid grid-cols-12 gap-4">
                                    <div className="col-span-12 md:col-span-6">
                                        <Label>{idx + 1}{idx === 0 ? 'st' : idx === 1 ? 'nd' : 'rd'} Date</Label>
                                        <input
                                            type="date"
                                            className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm"
                                            value={fitting.date}
                                            onChange={e => {
                                                const newFittings = [...formData.fittings];
                                                newFittings[idx].date = e.target.value;
                                                setFormData({ ...formData, fittings: newFittings });
                                            }}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-6">
                                        <Label>Notes</Label>
                                        <input
                                            className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm"
                                            placeholder="Add notes..."
                                            value={fitting.notes}
                                            onChange={e => {
                                                const newFittings = [...formData.fittings];
                                                newFittings[idx].notes = e.target.value;
                                                setFormData({ ...formData, fittings: newFittings });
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
                    <SectionHeader number="6" title="Order Options" />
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
                            onClick={() => setFormData({ ...formData, rushRequired: !formData.rushRequired })}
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

                {/* Authorization & Policies */}
                <div className="grid grid-cols-12 gap-8">
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm col-span-12 md:col-span-6">
                        <SectionHeader number="7" title="Authorization" />
                        <div className="border-t border-gray-200 mb-4" />
                        <div className="space-y-4">
                            <div>
                                <Label required>Customer Signature</Label>
                                <div className="border-2 border-dashed border-gray-200 rounded-xl h-32 bg-gray-50 flex flex-col items-center justify-center cursor-crosshair group hover:border-blue-300 transition-colors">
                                    <PenTool className="text-gray-300 group-hover:text-blue-400 transition-colors" size={24} />
                                    <span className="text-xs text-gray-400 mt-2 font-medium">Sign here</span>
                                </div>
                            </div>
                            <Input
                                label="Customer Print Name"
                                required
                                placeholder="Type name here"
                                value={formData.customerPrintName}
                                onChange={e => setFormData({ ...formData, customerPrintName: e.target.value })}
                            />
                        </div>
                    </section>

                    <section className="bg-gray-50 p-5 rounded-2xl border border-gray-200 col-span-12 md:col-span-6">
                        <SectionHeader number="8" title="Policy Agreement" />
                        <div className="mb-6">
                            <Label>Production & Cancellation Policy</Label>
                            <div className="p-4 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 leading-relaxed font-medium shadow-inner h-32 overflow-y-auto">
                                <p>Production time does not begin until all alterations are confirmed with approved signature.</p>
                                <p className="mt-2">Timeline excludes weekends and holidays. Changes after alteration completion will incur additional charges.</p>
                                <p className="mt-2 text-red-600">10% cancellation fee applies. 24–48 hour cancellation notice required.</p>
                                <p className="mt-2">Rush orders must be paid in full before production begins.</p>
                            </div>
                        </div>
                        <label className="flex items-start gap-3 cursor-pointer group p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <div className={clsx(
                                "w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center transition-all shrink-0",
                                formData.agreedToPolicy ? "bg-blue-600 border-blue-600" : "bg-white border-gray-300 group-hover:border-blue-400"
                            )}>
                                {formData.agreedToPolicy && <Check size={14} className="text-white" />}
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={formData.agreedToPolicy}
                                    onChange={() => setFormData({ ...formData, agreedToPolicy: !formData.agreedToPolicy })}
                                />
                            </div>
                            <span className="text-xs font-bold text-gray-800 leading-tight">I agree to the production & cancellation terms <span className="text-red-500">*</span></span>
                        </label>
                    </section>
                </div>
            </div>
        </Modal>
    );
};

export default AlterationForm;
