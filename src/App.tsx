import { useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { DoctorCareSection } from './components/DoctorCareSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { MEDICAL_SERVICES } from './data/hospitalData';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState(
    MEDICAL_SERVICES[1].departmentOption
  );

  function handleSelectService(department: string) {
    setSelectedDepartment(department);
    const section = document.getElementById('appointment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={handleSelectService} />
        <DoctorCareSection />
        <AppointmentSection
          selectedDepartment={selectedDepartment}
          onDepartmentChange={setSelectedDepartment}
        />
      </main>
      <Footer />
    </div>
  );
}
