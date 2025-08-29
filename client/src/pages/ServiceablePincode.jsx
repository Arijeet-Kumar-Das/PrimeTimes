import PageLayout from '../components/layout/PageLayout';
import ServiceablePincodeHero from '../components/sections/ServiceablePincodeHero';
import CoverageAreas from '../components/sections/CoverageAreas';

const ServiceablePincode = () => {
  return (
    <PageLayout currentPage="serviceable-pincode">
      <ServiceablePincodeHero />
      <CoverageAreas />
    </PageLayout>
  );
};

export default ServiceablePincode;
