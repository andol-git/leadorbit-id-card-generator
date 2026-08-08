import { MainLayout } from "@/layouts/MainLayout";
import { Card } from "@/shared/components/Card";

import EmployeeForm from "@/features/employee/components/EmployeeForm";
import IDCardPreview from "@/features/id-card/components/IDCardPreview";

const HomePage = () => {
  return (
    <MainLayout>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <Card>
            <EmployeeForm />
          </Card>
        </div>

        <div className="col-span-8">
          <Card>
            <IDCardPreview />
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default HomePage;
