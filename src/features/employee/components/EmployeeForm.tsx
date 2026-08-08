import { useState, type ChangeEvent } from "react";

import { useEmployee } from "@/providers/EmployeeProvider";
import { Input } from "@/shared/components/Input";
import { Select } from "@/shared/components/Select";
import { BLOOD_GROUPS } from "@/shared/components/constants/bloodGroups";

import { PhotoCropModal } from "./PhotoCropModal";

const FormField = ({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) => (
  <div>
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>
    {children}
  </div>
);

const EmployeeForm = () => {
  const { employee, setEmployee } = useEmployee();
  const [photoToCrop, setPhotoToCrop] = useState<string | null>(null);
  const [photoInputKey, setPhotoInputKey] = useState(0);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoToCrop(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleCropCancel = () => {
    setPhotoToCrop(null);
    setPhotoInputKey((previous) => previous + 1);
  };

  const handleCropSave = (croppedImage: string) => {
    setEmployee((previous) => ({
      ...previous,
      photo: croppedImage,
    }));
    setPhotoToCrop(null);
    setPhotoInputKey((previous) => previous + 1);
  };

  return (
    <div className="space-y-4">
      <FormField label="Serial No" htmlFor="serialNo">
        <Input
          id="serialNo"
          placeholder="Enter serial number"
          value={employee.serialNo}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              serialNo: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Employee ID" htmlFor="employeeId">
        <Input
          id="employeeId"
          placeholder="Enter employee ID"
          value={employee.employeeId}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              employeeId: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Employee Name" htmlFor="employeeName">
        <Input
          id="employeeName"
          placeholder="Enter employee name"
          value={employee.employeeName}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              employeeName: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Designation" htmlFor="designation">
        <Input
          id="designation"
          placeholder="Enter designation"
          value={employee.designation}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              designation: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Date of Birth" htmlFor="dateOfBirth">
        <Input
          id="dateOfBirth"
          type="date"
          value={employee.dateOfBirth}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              dateOfBirth: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Blood Group" htmlFor="bloodGroup">
        <Select
          id="bloodGroup"
          value={employee.bloodGroup}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              bloodGroup: event.target.value,
            }))
          }
        >
          <option value="">Select blood group</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Work Location" htmlFor="workLocation">
        <Input
          id="workLocation"
          placeholder="Enter work location"
          value={employee.workLocation}
          onChange={(event) =>
            setEmployee((previous) => ({
              ...previous,
              workLocation: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Photo" htmlFor="photo">
        <Input
          key={photoInputKey}
          id="photo"
          type="file"
          accept="image/*"
          onChange={handlePhotoChange}
        />
        {employee.photo && (
          <button
            type="button"
            onClick={() => setPhotoToCrop(employee.photo!)}
            className="mt-2 text-sm font-medium text-blue-600 hover:underline"
          >
            Adjust photo
          </button>
        )}
      </FormField>

      {photoToCrop && (
        <PhotoCropModal
          imageSrc={photoToCrop}
          onCancel={handleCropCancel}
          onSave={handleCropSave}
        />
      )}
    </div>
  );
};

export default EmployeeForm;
