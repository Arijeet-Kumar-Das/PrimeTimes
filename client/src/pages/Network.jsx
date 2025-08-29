import PageLayout from '../components/layout/PageLayout';
import NetworkHero from '../components/sections/NetworkHero';
import NetworkInfo from '../components/sections/NetworkInfo';
import NetworkCapabilities from '../components/sections/NetworkCapabilities';
import Clients from '../components/sections/Clients';

const Network = () => {
  return (
    <PageLayout currentPage="network">
      <NetworkHero />
      <NetworkInfo />
      <NetworkCapabilities />
      <Clients />
    </PageLayout>
  );
};

export default Network;
