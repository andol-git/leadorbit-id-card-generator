import {
  createContext,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export interface Employee {
  serialNo: string;
  employeeId: string;
  employeeName: string;
  designation: string;
  dateOfBirth: string;
  bloodGroup: string;
  workLocation: string;
  photo?: string;
}

const initialEmployee: Employee = {
  serialNo: "",
  employeeId: "",
  employeeName: "",
  designation: "",
  dateOfBirth: "",
  bloodGroup: "",
  workLocation: "",
  photo: "",
};

interface EmployeeContextType {
  employee: Employee;
  setEmployee: Dispatch<SetStateAction<Employee>>;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
  undefined,
);

export const EmployeeProvider = ({ children }: { children: ReactNode }) => {
  const [employee, setEmployee] = useState(initialEmployee);

  const value = useMemo(
    () => ({
      employee,
      setEmployee,
    }),
    [employee],
  );

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error("useEmployee must be used within EmployeeProvider");
  }

  return context;
};
