import { useEmployee } from "@/providers/EmployeeProvider";
import logo from "@/assets/brand/logo.svg";

import {
  BloodDropIcon,
  CalendarIcon,
  GlobeIcon,
  IdBadgeIcon,
  LocationPinIcon,
  MailIcon,
  PhoneIcon,
} from "./icons";

const HEXAGON_CLIP =
  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

const DetailRow = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-2 text-[13px]">
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#f2811d] text-[#f2811d]">
      {icon}
    </span>
    <span className="w-22 shrink-0 font-medium uppercase tracking-wide text-slate-600">
      {label}
    </span>
    <span className="text-slate-400">:</span>
    <span className="truncate font-semibold text-slate-800">{value}</span>
  </div>
);

const IDCardPreview = () => {
  const { employee } = useEmployee();

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-bold">Live Preview</h2>

      <div className="relative mx-auto w-95 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl">
        <div className="pointer-events-none absolute left-0 top-0 h-24 w-24 overflow-hidden">
          <div className="absolute -left-12 -top-12 h-24 w-48 rotate-45 bg-linear-to-r from-[#14284b] to-[#f2811d]" />
        </div>

        <div className="absolute left-1/2 top-3 h-3 w-16 -translate-x-1/2 rounded-full bg-slate-100 ring-1 ring-inset ring-slate-300" />

        <div className="px-6 pb-6 pt-10">
          <img src={logo} alt="Company logo" className="mx-auto h-14 w-auto" />

          <div className="relative mx-auto mt-5 h-36 w-36">
            <div
              className="absolute inset-0 bg-linear-to-br from-[#f2811d] to-[#d92b2b] p-0.75"
              style={{ clipPath: HEXAGON_CLIP }}
            >
              <div
                className="h-full w-full bg-slate-100"
                style={{ clipPath: HEXAGON_CLIP }}
              >
                {employee.photo ? (
                  <img
                    src={employee.photo}
                    alt={employee.employeeName || "Employee photo"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    No Photo
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xl font-extrabold uppercase tracking-wide text-[#14284b]">
              {employee.employeeName || "Employee Name"}
            </p>
            <div className="mx-auto mt-2 flex items-center justify-center gap-2">
              <span className="h-px w-16 bg-slate-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#f2811d]" />
              <span className="h-px w-16 bg-slate-300" />
            </div>
          </div>

          <div className="mt-3 flex justify-center">
            <span className="rounded-full bg-linear-to-r from-[#f2811d] to-[#d92b2b] px-6 py-1.5 text-sm font-bold uppercase tracking-wide text-white">
              {employee.designation || "Designation"}
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            <DetailRow
              icon={<IdBadgeIcon className="h-3.5 w-3.5" />}
              label="Emp ID"
              value={employee.employeeId || "-"}
            />
            <DetailRow
              icon={<IdBadgeIcon className="h-3.5 w-3.5" />}
              label="Serial No"
              value={employee.serialNo || "-"}
            />
            <DetailRow
              icon={<CalendarIcon className="h-3.5 w-3.5" />}
              label="DOB"
              value={employee.dateOfBirth || "-"}
            />
            <DetailRow
              icon={<LocationPinIcon className="h-3.5 w-3.5" />}
              label="Location"
              value={employee.workLocation || "-"}
            />
            <DetailRow
              icon={<BloodDropIcon className="h-3.5 w-3.5" />}
              label="Blood"
              value={employee.bloodGroup || "-"}
            />
          </div>

          <div className="mt-6 flex justify-end">
            <div className="text-right">
              <div className="h-6 w-32 border-b border-slate-300" />
              <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Authorised Signature
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-2">
          <svg
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            className="block h-3.5 w-full text-[#f2811d]"
          >
            <path
              d="M0,12 C100,0 300,24 400,12 L400,24 L0,24 Z"
              fill="currentColor"
            />
          </svg>

          <div className="bg-[#14284b] px-4 py-3">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-white">
              <span className="flex items-center gap-1">
                <GlobeIcon className="h-3 w-3 text-[#f2811d]" />
                www.yourcompany.com
              </span>
              <span className="opacity-30">|</span>
              <span className="flex items-center gap-1">
                <MailIcon className="h-3 w-3 text-[#f2811d]" />
                info@yourcompany.com
              </span>
              <span className="opacity-30">|</span>
              <span className="flex items-center gap-1">
                <PhoneIcon className="h-3 w-3 text-[#f2811d]" />
                +91 00000 00000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDCardPreview;
