import { useState } from 'react';
import { Save, Printer, Mail, Send, ChevronDown, ChevronUp } from 'lucide-react';
import Modal from '../ui/Modal';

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

    const [isPolicyExpanded, setIsPolicyExpanded] = useState(false);

    const SectionHeader = ({ title }: { title: string }) => (
        <div className="bg-gray-100 px-4 py-2 border-y border-gray-200 mb-4 rounded-md">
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
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all"
        />
    );

    const TextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { required?: boolean }) => (
        <textarea
            {...props}
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm min-h-[80px] transition-all"
        />
    );

    const Toggle = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (val: boolean) => void }) => (
        <label className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors select-none">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <div
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}
                onClick={() => onChange(!checked)}
            >
                <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
        </label>
    );

    const FooterActions = (
        <>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-bold bg-white border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all">
                <Save size={18} />
                Save Draft
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-blue-700 font-bold bg-blue-50 border-2 border-blue-200 rounded-lg hover:bg-blue-100 transition-all">
                <Mail size={18} />
                Email Copy
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-emerald-700 font-bold bg-emerald-50 border-2 border-emerald-200 rounded-lg hover:bg-emerald-100 transition-all">
                <Printer size={18} />
                Save & Print
            </button>
            <button className="flex items-center gap-2 px-8 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
                <Send size={18} />
                Submit Form
            </button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Embroidery Slip Form"
            orderNumber={formData.orderNumber || 'New Order'}
            footerActions={FooterActions}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                    {/* Section 1: Order Information */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="1. Order Information" />
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Order #</Label>
                                <Input
                                    type="text"
                                    value={formData.orderNumber}
                                    onChange={e => setFormData({ ...formData, orderNumber: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>Est. Collection Date</Label>
                                <Input
                                    type="date"
                                    value={formData.collectionDate}
                                    onChange={e => setFormData({ ...formData, collectionDate: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Customer Details */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="2. Customer Details" />
                        <div className="space-y-4">
                            <div>
                                <Label required>Name</Label>
                                <Input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label required>Telephone</Label>
                                    <Input
                                        type="tel"
                                        required
                                        value={formData.telephone}
                                        onChange={e => setFormData({ ...formData, telephone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label>Email Address</Label>
                                    <Input
                                        type="email"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Design Details */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="3. Design Details" />
                        <div className="space-y-4">
                            {[1, 2, 3].map(num => (
                                <div key={num} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <h4 className="text-xs font-bold text-blue-600 uppercase mb-3 border-b border-gray-200 pb-2">Design Block {num}</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label>Design Name ({num})</Label>
                                            <Input
                                                type="text"
                                                value={(formData as any)[`design${num}Name`]}
                                                onChange={e => setFormData({ ...formData, [`design${num}Name`]: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <Label>Placement ({num})</Label>
                                            <Input
                                                type="text"
                                                value={(formData as any)[`design${num}Placement`]}
                                                onChange={e => setFormData({ ...formData, [`design${num}Placement`]: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Section 4 & 5: Garment & Placement - Combined for better flow */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="4. Garment & Placement" />
                        <div className="space-y-6">
                            <div>
                                <Label required>Garment Type & Quantity</Label>
                                <TextArea
                                    required
                                    placeholder="e.g. 5x Navy Blue Hoodies, XL"
                                    value={formData.garmentDetails}
                                    onChange={e => setFormData({ ...formData, garmentDetails: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>Placement Instruction</Label>
                                <label className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg cursor-pointer hover:bg-yellow-100/50 transition-colors">
                                    <input
                                        type="checkbox"
                                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        checked={formData.placementMarked}
                                        onChange={e => setFormData({ ...formData, placementMarked: e.target.checked })}
                                    />
                                    <span className="text-sm text-yellow-800 font-medium">
                                        Check if placement is marked clearly with X on garment <span className="text-red-500">*</span>
                                    </span>
                                </label>
                            </div>
                        </div>
                    </section>

                    {/* Section 6: Customization */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="5. Customization Details" />
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Thread Color</Label>
                                    <Input
                                        type="text"
                                        value={formData.threadColor}
                                        onChange={e => setFormData({ ...formData, threadColor: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label>Font Style</Label>
                                    <Input
                                        type="text"
                                        value={formData.fontStyle}
                                        onChange={e => setFormData({ ...formData, fontStyle: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <Label>Additional Notes</Label>
                                <TextArea
                                    placeholder="Any specific requests or constraints..."
                                    value={formData.notes}
                                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 7: Order Options */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="6. Order Options" />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <Toggle
                                label="Setup Required"
                                checked={formData.setupRequired}
                                onChange={val => setFormData({ ...formData, setupRequired: val })}
                            />
                            <Toggle
                                label="Edit Design"
                                checked={formData.editDesignRequired}
                                onChange={val => setFormData({ ...formData, editDesignRequired: val })}
                            />
                            <Toggle
                                label="Rush Order"
                                checked={formData.rushRequired}
                                onChange={val => setFormData({ ...formData, rushRequired: val })}
                            />
                        </div>
                    </section>

                    {/* Section 8: Signature Section */}
                    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <SectionHeader title="7. Authorization" />
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-8 items-end">
                                <div className="border-b-2 border-gray-300 pb-2">
                                    <p className="text-sm font-handwriting text-gray-500 italic h-6">Signed digitally</p>
                                    <Label>Employee Signature</Label>
                                </div>
                                <div>
                                    <Label>Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.employeeSignatureDate}
                                        onChange={e => setFormData({ ...formData, employeeSignatureDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="border-b-2 border-gray-300 pb-2 mt-4 pt-4">
                                <p className="text-sm font-handwriting text-gray-500 italic h-6"></p>
                                <Label required>Customer Signature</Label>
                            </div>
                        </div>
                    </section>

                    {/* Section 9: Policy Information (Collapsible) */}
                    <section className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                        <button
                            onClick={() => setIsPolicyExpanded(!isPolicyExpanded)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                        >
                            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">8. Terms & Policies</h3>
                            {isPolicyExpanded ? <ChevronUp size={20} className="text-gray-500" /> : <ChevronDown size={20} className="text-gray-500" />}
                        </button>

                        {isPolicyExpanded && (
                            <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2 duration-200">
                                <div className="space-y-3 text-[11px] leading-relaxed text-gray-600 bg-white p-4 rounded-lg border border-gray-200">
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Setup Time:</span>
                                        <span>Estimated setup time is 24–48 hours for digital samples and 72 hours for physical samples, excluding weekends and holidays.</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Sample Charges:</span>
                                        <span>Up to 2 samples are free. Additional samples are $10 per sample.</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Ownership:</span>
                                        <span>Setup charges are for labour and exclusive rights only. All setup files remain property of the company.</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Design Edits:</span>
                                        <span>Edits to existing logos incur a minimum charge of $35.</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Rush Payment:</span>
                                        <span>Rush orders must be paid in full before production begins.</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-gray-800 shrink-0">Pickup:</span>
                                        <span>Pickup time is after 3pm on the indicated collection date.</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </Modal>
    );
};

export default EmbroiderySlipForm;
