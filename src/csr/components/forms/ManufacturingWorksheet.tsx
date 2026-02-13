import { useState } from 'react';
import { Save, Printer, Mail, Send, Scissors, User, Ruler, Factory, Clock } from 'lucide-react';
import Modal from '../ui/Modal';
import clsx from 'clsx';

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
        workOrderNumber: orderId || `MW-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString().split('T')[0],
        rushRequired: false,
    });

    const SectionHeader = ({ title, icon: Icon }: { title: string; icon?: any }) => (
        <div className="flex items-center gap-2 mb-4 mt-6 first:mt-0 border-b-2 border-gray-100 pb-2">
            {Icon && <div className="p-1.5 bg-gray-100 rounded-lg text-gray-700"><Icon size={16} /></div>}
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">{title}</h3>
        </div>
    );

    const SubHeader = ({ title }: { title: string }) => (
        <div className="border-b border-gray-200 pb-1 mb-3 mt-4">
            <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-wide">{title}</h4>
        </div>
    );

    const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-wide">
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

    const FooterActions = (
        <>
            <button className="px-6 py-2.5 text-xs font-black uppercase tracking-widest text-gray-600 bg-white border-2 border-gray-200 hover:border-black hover:text-black transition-all rounded-lg">
                Save Draft
            </button>
            <button className="px-6 py-2.5 text-xs font-black uppercase tracking-widest text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all rounded-lg">
                Email Copy
            </button>
            <button
                className="flex items-center gap-2 px-6 py-2.5 text-xs font-black uppercase tracking-widest text-white bg-gray-800 hover:bg-black transition-all rounded-lg"
            >
                <Printer size={16} />
                Save & Print
            </button>
            <button className="flex items-center gap-2 px-8 py-2.5 text-xs font-black uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xl rounded-lg hover:shadow-blue-200">
                <Send size={16} />
                Submit
            </button>
        </>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Manufacturing Worksheet"
            orderNumber={formData.workOrderNumber}
            footerActions={FooterActions}
        >
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tighter leading-none text-gray-900">Production Log</h1>
                    <p className="text-xs font-bold mt-1 text-gray-500 uppercase tracking-widest">Garment Production & Measurement Records</p>
                </div>
                <div className="text-right">
                    <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-gray-200 shadow-sm">
                        <Factory size={16} className="text-gray-400" />
                        <span className="text-xs font-mono font-bold">{formData.workOrderNumber}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column - Core Info */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Section 1: Customer Information */}
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <SectionHeader title="1. Customer Info" icon={User} />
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
                            <div>
                                <Label required>Est. Completion Date</Label>
                                <Input
                                    type="date"
                                    required
                                    value={formData.completionDate}
                                    onChange={e => setFormData({ ...formData, completionDate: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Garment Details */}
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <SectionHeader title="2. Garment Details" icon={Scissors} />
                        <div className="space-y-4">
                            <div>
                                <Label required>Quantity</Label>
                                <Input
                                    type="number"
                                    required
                                    min="1"
                                    value={formData.quantity}
                                    onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                                />
                            </div>
                            <div>
                                <Label required>Garment Description</Label>
                                <TextArea
                                    required
                                    placeholder="Detailed description of style, fabric, and special features..."
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 7: Order Options */}
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <SectionHeader title="Options" icon={Clock} />
                        <label className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                            <span className="text-xs font-bold text-gray-700 uppercase">Rush Required</span>
                            <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                                checked={formData.rushRequired}
                                onChange={e => setFormData({ ...formData, rushRequired: e.target.checked })}
                            />
                        </label>
                    </section>
                </div>

                {/* Middle Column - Measurements */}
                <div className="lg:col-span-5 space-y-6">
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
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
                                        onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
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
                                        onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column - Notes & Policies */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Section 4: Fitting Notes */}
                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <SectionHeader title="4. Fitting Notes" />
                        <div className="space-y-4">
                            {[1, 2, 3].map(num => (
                                <div key={num}>
                                    <Label>{num}{num === 1 ? 'st' : num === 2 ? 'nd' : 'rd'} Fitting Notes</Label>
                                    <TextArea
                                        className="min-h-[50px] text-xs"
                                        value={(formData as any)[`fittingNotes${num}`]}
                                        onChange={e => setFormData({ ...formData, [`fittingNotes${num}`]: e.target.value })}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <SectionHeader title="5. Signatures" />
                        <div className="space-y-4">
                            <div className="border-b-2 border-dashed border-gray-200 pb-4">
                                <Label required>Customer Signature</Label>
                                <div className="h-8 bg-gray-50 rounded border border-gray-100 mt-1"></div>
                            </div>
                            <div>
                                <Label>Measurement Taken By</Label>
                                <Input
                                    value={formData.measurementTakenBy}
                                    onChange={e => setFormData({ ...formData, measurementTakenBy: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>Sales Representative</Label>
                                <Input
                                    value={formData.salesRep}
                                    onChange={e => setFormData({ ...formData, salesRep: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    <section className="bg-gray-100 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-[10px] font-black uppercase mb-3 text-gray-800 tracking-widest border-b border-gray-300 pb-2">Production Policies</h4>
                        <ul className="space-y-2 text-[9px] leading-relaxed text-gray-600 font-bold uppercase list-disc pl-3">
                            <li>Production begins only after fabric and style confirmation.</li>
                            <li>No changes once production starts.</li>
                            <li>Excludes weekends and holidays.</li>
                            <li>Measurements remain company property.</li>
                            <li>Changes after cutting incur charges.</li>
                            <li>Rush orders must be paid in full.</li>
                        </ul>
                    </section>
                </div>
            </div>
        </Modal>
    );
};

export default ManufacturingWorksheet;
