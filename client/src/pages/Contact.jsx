import PageLayout from '../components/layout/PageLayout';
import ContactHero from '../components/sections/ContactHero';
import OfficeLocations from '../components/sections/OfficeLocations';
import ContactForm from '../components/sections/ContactForm';

const Contact = () => {
  return (
    <PageLayout currentPage="contact">
      <ContactHero />
      <OfficeLocations />
      <ContactForm />
    </PageLayout>
  );
};

export default Contact;
