import { useState, useEffect } from 'react';
import { X, Save, AlertCircle, CheckCircle, Plus, FileText } from 'lucide-react';
import { Stage, StageName } from '../types';
import clsx from 'clsx';
import AlterationForm from './forms/AlterationForm';
import EmbroiderySlipForm from './forms/EmbroiderySlipForm';
import ManufacturingWorksheet from './forms/ManufacturingWorksheet';

interface AddOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  currentStage: StageName;
  stages: Stage[];
  onSave: (updatedStages: Stage[]) => void;
}

const AVAILABLE_ADDONS = ['Alteration', 'Embroidery', 'Manufacturing', 'Custom Request', 'Rush Processing'];

const AddOnModal = ({ isOpen, onClose, productName, currentStage, stages, onSave }: AddOnModalProps) => {
  const [localStages, setLocalStages] = useState<Stage[]>([]);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [isAlterationFormOpen, setIsAlterationFormOpen] = useState(false);
  const [isEmbroideryFormOpen, setIsEmbroideryFormOpen] = useState(false);
  const [isManufacturingFormOpen, setIsManufacturingFormOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLocalStages(JSON.parse(JSON.stringify(stages))); // Deep copy
      setActiveAccordion(currentStage); // Default to current stage
    }
  }, [isOpen, stages, currentStage]);

  if (!isOpen) return null;

  const handleAddOnToggle = (stageIdx: number, addon: string) => {
    const updated = [...localStages];
    const stage = updated[stageIdx];

    if (!stage.addons) stage.addons = [];

    if (stage.addons.includes(addon)) {
      stage.addons = stage.addons.filter(a => a !== addon);
    } else {
      stage.addons.push(addon);
      // Automatically open forms based on selection
      if (addon === 'Alteration') {
        setIsAlterationFormOpen(true);
      } else if (addon === 'Embroidery') {
        setIsEmbroideryFormOpen(true);
      } else if (addon === 'Manufacturing') {
        setIsManufacturingFormOpen(true);
      }
    }

    setLocalStages(updated);
  };

  const handleNoteChange = (stageIdx: number, note: string) => {
    const updated = [...localStages];
    updated[stageIdx].notes = note;
    setLocalStages(updated);
  };

  const handleSave = () => {
    onSave(localStages);
    onClose();
  };

  const handleRemoveAddon = (stageIdx: number, addon: string) => {
    const updated = [...localStages];
    const stage = updated[stageIdx];
    if (stage.addons) {
      stage.addons = stage.addons.filter(a => a !== addon);
      setLocalStages(updated);
    }
  };

  const handleClearStageAddons = (stageIdx: number) => {
    const updated = [...localStages];
    updated[stageIdx].addons = [];
    setLocalStages(updated);
  };

  // Eligibility: current + upcoming only, completed/delivered locked
  const currentStageIdx = localStages.findIndex(s => s.name === currentStage);
  const stagesWithMeta = localStages.map((stage, idx) => ({
    ...stage,
    originalIdx: idx,
    isEligible: idx >= currentStageIdx && stage.status !== 'Completed' && stage.name !== 'Delivered'
  }));
  const hasChanges = JSON.stringify(localStages) !== JSON.stringify(stages);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 md:p-6 transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="addon-modal-card">

        {/* Header */}
        <div className="addon-modal-header sticky top-0 z-10">
          <div>
            <h2 className="addon-title">Manage Add-Ons</h2>
            <p className="addon-product">Product: <span className="addon-product-name">{productName}</span></p>
          </div>
          <button onClick={onClose} className="addon-close-btn">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="addon-body">
          <div className="addon-info">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <p>
              Add-ons can only be applied to the <strong>current</strong> ({currentStage}) and <strong>upcoming</strong> stages.
              Completed stages are locked to preserve workflow integrity.
            </p>
          </div>

          <div className="space-y-4">
            {stagesWithMeta.map((stage, idx) => {

              const isExpanded = activeAccordion === stage.name;

              return (
                <div key={idx} className={clsx(
                  "stage-block",
                  isExpanded ? "active" : ""
                )}>
                  <button
                    onClick={() => stage.isEligible && setActiveAccordion(isExpanded ? null : stage.name)}
                    className={clsx("stage-header", !stage.isEligible && "disabled")}
                    disabled={!stage.isEligible}
                  >
                    <div className="stage-left">
                      <span className={clsx("stage-dot", stage.name === currentStage ? "current" : "")} />
                      <span className={clsx("stage-name", stage.name === currentStage ? "current" : "")}>
                        {stage.name}
                      </span>
                      {stage.addons && stage.addons.length > 0 && (
                        <span className="stage-count-badge">{stage.addons.length}</span>
                      )}
                    </div>
                    <div className={clsx("stage-chevron", isExpanded ? "rotated" : "")}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="stage-content">
                       {stage.addons && stage.addons.length > 0 && (
                         <div className="addon-chips">
                           {stage.addons.map(a => (
                             <span key={a} className="addon-chip">
                               <CheckCircle size={14} />
                               {a}
                               <button
                                 className="chip-remove"
                                 onClick={(e) => {
                                   e.preventDefault();
                                   e.stopPropagation();
                                   handleRemoveAddon(stage.originalIdx, a);
                                 }}
                               >
                                 ×
                               </button>
                             </span>
                           ))}
                           <button
                             className="chip-clear"
                             onClick={(e) => {
                               e.preventDefault();
                               e.stopPropagation();
                               handleClearStageAddons(stage.originalIdx);
                             }}
                           >
                             Clear
                           </button>
                         </div>
                       )}
                      <div className="addon-section">
                        <label className="section-label">Select Add-Ons</label>
                        <div className="addon-grid">
                          {AVAILABLE_ADDONS.map(addon => (
                            <label
                              key={addon}
                              className={clsx(
                                "addon-card",
                                stage.addons?.includes(addon) && "selected"
                              )}
                            >
                              <input
                                type="checkbox"
                                className="sr-only"
                                checked={stage.addons?.includes(addon) || false}
                                onChange={() => handleAddOnToggle(stage.originalIdx, addon)}
                              />
                              <span className="addon-card-label">{addon}</span>
                              {stage.addons?.includes(addon) && (
                                <span className="addon-card-check"><CheckCircle size={16} /></span>
                              )}
                              {(addon === 'Alteration' || addon === 'Embroidery' || addon === 'Manufacturing') && stage.addons?.includes(addon) && (
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (addon === 'Alteration') setIsAlterationFormOpen(true);
                                    else if (addon === 'Embroidery') setIsEmbroideryFormOpen(true);
                                    else setIsManufacturingFormOpen(true);
                                  }}
                                  className="pill-action"
                                  title={`Open ${addon} Form`}
                                >
                                  <FileText size={14} />
                                </button>
                              )}
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="addon-section">
                        <label className="section-label">Notes / Remarks</label>
                        <textarea
                          className="addon-notes"
                          placeholder="Add any specific instructions for this stage..."
                          value={stage.notes || ''}
                          onChange={(e) => handleNoteChange(stage.originalIdx, e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="addon-modal-footer sticky bottom-0 z-10">
          <button onClick={onClose} className="btn-cancel">
            Cancel
          </button>
          <button onClick={handleSave} className="btn-save" disabled={!hasChanges}>
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      <AlterationForm
        isOpen={isAlterationFormOpen}
        onClose={() => setIsAlterationFormOpen(false)}
        productName={productName}
      />

      <EmbroiderySlipForm
        isOpen={isEmbroideryFormOpen}
        onClose={() => setIsEmbroideryFormOpen(false)}
        customerName="Jane Doe"
      />

      <ManufacturingWorksheet
        isOpen={isManufacturingFormOpen}
        onClose={() => setIsManufacturingFormOpen(false)}
        customerName="Jane Doe"
      />
    </div>
  );
};

export default AddOnModal;
