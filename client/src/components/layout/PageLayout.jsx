import PageNavbar from './PageNavbar';
import Footer from './Footer';

const PageLayout = ({ children, currentPage }) => {
  return (
    <div className="min-h-screen">
      <PageNavbar currentPage={currentPage} />
      <main className="pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
