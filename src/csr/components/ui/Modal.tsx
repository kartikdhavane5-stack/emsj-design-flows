
import { X } from 'lucide-react';
import React, { useState, useEffect } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    orderNumber?: string;
    children: React.ReactNode;
    footerActions?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, orderNumber, children, footerActions }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => setShow(true), 10);
        } else {
            setShow(false);
            setTimeout(() => {
                document.body.style.overflow = 'unset';
            }, 300);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen && !show) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            {/* Dark Overlay */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`bg-white w-[92%] max-w-[1200px] h-[94%] rounded-xl shadow-2xl relative flex flex-col overflow-hidden transform transition-all duration-300 ${show ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}
            >
                {/* Sticky Header */}
                <div className="flex-none px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white z-10 sticky top-0">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">{title}</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        {orderNumber && (
                            <div className="text-right">
                                <span className="text-xs font-semibold text-gray-500 uppercase block">Order #</span>
                                <span className="text-lg font-bold text-blue-600 font-mono">{orderNumber}</span>
                            </div>
                        )}
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
                    <div className="max-w-7xl mx-auto space-y-8">
                        {children}
                    </div>
                </div>

                {/* Sticky Footer */}
                {footerActions && (
                <div className="flex-none px-8 py-5 border-t border-gray-200 bg-white flex flex-wrap justify-end gap-3 z-10 sticky bottom-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        {footerActions}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
