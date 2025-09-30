// src/components/Layout.jsx
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <>
      <Header />

      {/* Page content container */}
      <main style={{
        width: '95%',
        display: 'flex',
        justifyContent: 'center',
        padding: '2rem 1rem',
        minHeight: '70vh'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '1200px'
        }}>
          {children}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Layout;
