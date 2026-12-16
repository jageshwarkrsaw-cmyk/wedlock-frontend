import React, { useEffect, useState } from "react";
import { Modal, Button } from "antd";
import { toast } from "sonner";
import { useUpdateInterestAndHobbiesMutation } from "../../Redux/Api/profile.api";

// Same options as the signup questionnaire (MultistepForm/Question11)
const HOBBY_OPTIONS = [
  "Sports", "Photography", "Dancing", "Theater", "Literature", "Art", "Music",
  "Cooking", "Cinema", "History", "Craft", "Pottery", "Carpentry", "Collecting", "None",
];

interface InterestHobbiesModalProps {
  isVisible: boolean;
  onClose: () => void;
  initialHobbies?: string[];
  onSaved?: () => void;
}

const InterestHobbiesModal: React.FC<InterestHobbiesModalProps> = ({
  isVisible,
  onClose,
  initialHobbies = [],
  onSaved,
}) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [updateHobbies, { isLoading }] = useUpdateInterestAndHobbiesMutation();

  // start from the saved hobbies each time the modal opens
  useEffect(() => {
    if (isVisible) setSelected(initialHobbies.filter((h) => HOBBY_OPTIONS.includes(h)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  const toggle = (hobby: string) => {
    setSelected((prev) => {
      if (hobby === "None") return prev.includes("None") ? [] : ["None"]; // "None" excludes the rest
      const withoutNone = prev.filter((h) => h !== "None");
      return withoutNone.includes(hobby) ? withoutNone.filter((h) => h !== hobby) : [...withoutNone, hobby];
    });
  };

  const handleSave = async () => {
    if (selected.length === 0) {
      toast.error("Please select at least one option");
      return;
    }
    try {
      await updateHobbies({ hobbies: selected }).unwrap();
      toast.success("Interests & hobbies updated successfully!");
      onSaved?.();
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update interests & hobbies");
    }
  };

  return (
    <Modal
      open={isVisible}
      onCancel={onClose}
      centered
      title={<span style={{ color: "#007EAF" }}>Interests & Hobbies</span>}
      footer={
        <div className="flex justify-end gap-3">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="primary"
            loading={isLoading}
            onClick={handleSave}
            className="border-none bg-[#007EAF]"
          >
            Save
          </Button>
        </div>
      }
    >
      <p className="mb-4 text-[#475467]">Select all that apply.</p>
      <div className="flex flex-wrap gap-3">
        {HOBBY_OPTIONS.map((hobby) => {
          const active = selected.includes(hobby);
          return (
            <button
              key={hobby}
              type="button"
              onClick={() => toggle(hobby)}
              className={`rounded-full border px-4 py-1.5 font-medium transition-colors ${
                active
                  ? "border-[#007EAF] bg-[#007EAF] text-white"
                  : "border-gray-300 bg-white text-slate-800 hover:border-[#007EAF]"
              }`}
            >
              {hobby}
            </button>
          );
        })}
      </div>
    </Modal>
  );
};

export default InterestHobbiesModal;
