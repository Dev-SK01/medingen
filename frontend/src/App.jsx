import React, { useState, useEffect, createContext, useContext } from 'react';
import axios from 'axios';
import { createGlobalStyle } from 'styled-components'; // For global styles without SCSS

// Global Styles using styled-components' createGlobalStyle for a similar effect as plain CSS
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  body {
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    background-color: #f5f5f5;
    color: #333;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .container {
    max-width: 1366px;
    margin: 0 auto;
    padding: 20px;
  }

  .section-title {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 20px;
    color: #333;
  }

  /* Utility classes for responsiveness */
  .flex {
    display: flex;
  }
  .flex-col {
    flex-direction: column;
  }
  .items-center {
    align-items: center;
  }
  .justify-center {
    justify-content: center;
  }
  .justify-between {
    justify-content: space-between;
  }
  .text-center {
    text-align: center;
  }
  .w-full {
    width: 100%;
  }
  .p-4 {
    padding: 16px;
  }
  .my-4 {
    margin-top: 16px;
    margin-bottom: 16px;
  }
  .mb-4 {
    margin-bottom: 16px;
  }
  .rounded-lg {
    border-radius: 8px;
  }
  .shadow-md {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
  .bg-white {
    background-color: #fff;
  }

  /* Responsive Adjustments */
  @media (max-width: 768px) {
    .product-detail-layout {
      flex-direction: column;
    }
    .common-medicines-grid {
      grid-template-columns: 1fr;
    }
    .header-nav {
      flex-direction: column;
      align-items: flex-start;
    }
    .header-nav .right-items {
      margin-top: 10px;
      width: 100%;
      justify-content: space-around;
    }
  }

  @media (min-width: 769px) and (max-width: 1366px) {
    .common-medicines-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }
  }
`;

// Context for Authentication
const AuthContext = createContext(null);

const API_BASE_URL = 'http://localhost:5000/api'; // Ensure this matches your Flask API URL

// Custom Hook for Authentication
const useAuth = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, { username, password });
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setIsAuthenticated(true);
      return true;
    } catch (err) {
      setError('Login failed: Invalid credentials or server error.');
      console.error('Login error:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setIsAuthenticated(false);
  };

  return { token, isAuthenticated, login, logout, loading, error };
};


// Component: Header
const Header = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <header style={{ backgroundColor: '#fff', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img src="https://medingen.com/wp-content/uploads/2023/12/medingen_final.png" alt="Medingen Logo" style={{ height: '40px', marginRight: '10px' }} />
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>Medingen</span>
      </div>
      <nav className="header-nav" style={{ display: 'flex', alignItems: 'center', flexGrow: 1, justifyContent: 'flex-end' }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex' }}>
          <li style={{ marginLeft: '20px' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Prescriptions</a></li>
          <li style={{ marginLeft: '20px' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Diagnostics</a></li>
          <li style={{ marginLeft: '20px' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Lab Tests</a></li>
          <li style={{ marginLeft: '20px' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>More</a></li>
        </ul>
        <div className="right-items" style={{ marginLeft: '30px', display: 'flex', alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: '15px', color: '#555' }}>
            <i className="fas fa-search"></i>
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: '15px', color: '#555' }}>
            <i className="fas fa-shopping-cart"></i>
          </button>
          {isAuthenticated ? (
            <button onClick={logout} style={{ background: '#007bff', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
              Logout
            </button>
          ) : (
            <button style={{ background: '#007bff', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
              Login/Signup
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};


// Component: Product Details Section
const ProductDetails = ({ product, saltContent }) => {
  const [activeTab, setActiveTab] = useState('About Product');

  if (!product) return null;

  const tabs = [
    { name: 'About Product', content: product.about_product },
    { name: 'Uses of UDILIV 300MG TABLET 15\'S', content: product.uses_of_product },
    { name: 'How to use UDILIV 300MG TABLET 15\'S', content: product.how_to_use },
    { name: 'How UDILIV 300MG TABLET 15\'S Works', content: product.how_it_works },
    { name: 'Side Effects of UDILIV 300MG TABLET 15\'S', content: product.side_effects },
    { name: 'Drug Interactions', content: product.drug_interactions },
    { name: 'Safety Advice', content: product.safety_advice },
    { name: 'Expert Advice', content: product.expert_advice }
  ];

  return (
    <section className="product-details p-4 my-4 bg-white rounded-lg shadow-md">
      <h2 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>{product.name}</h2>
      {saltContent && saltContent.length > 0 && (
        <p style={{ color: '#666', marginBottom: '15px' }}>
          Salt composition: <span style={{ fontWeight: '500' }}>{saltContent[0].salt_name}</span>
        </p>
      )}

      <div className="product-info-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px', marginBottom: '20px' }}>
        <div className="product-meta">
          <p style={{ margin: '5px 0' }}>Price: <span style={{ fontWeight: 'bold' }}>Rs. {product.price}</span></p>
          {saltContent && saltContent.length > 0 && (
            <>
              <p style={{ margin: '5px 0' }}>Packaging: {saltContent[0].packaging}</p>
              <p style={{ margin: '5px 0' }}>Manufacturer: {saltContent[0].manufacturer}</p>
            </>
          )}
        </div>
      </div>

      <div className="tabs-navigation" style={{ display: 'flex', borderBottom: '1px solid #eee', marginBottom: '20px', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            style={{
              padding: '10px 15px',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              fontWeight: activeTab === tab.name ? '600' : 'normal',
              color: activeTab === tab.name ? '#007bff' : '#555',
              borderBottom: activeTab === tab.name ? '2px solid #007bff' : '2px solid transparent',
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tabs.find(tab => tab.name === activeTab)?.content ? (
            <p style={{ lineHeight: '1.6', color: '#444' }}>{tabs.find(tab => tab.name === activeTab).content}</p>
        ) : (
            <p style={{ lineHeight: '1.6', color: '#444' }}>No content available for this section.</p>
        )}
      </div>
    </section>
  );
};


// Component: FAQ Section
const FAQSection = ({ faqContent }) => {
    if (!faqContent) return null;

    const parseFAQ = (text) => {
        const questions = text.split('\n\nQ: ').filter(Boolean).map(q => 'Q: ' + q);
        return questions.map(qText => {
            const parts = qText.split('\nA: ');
            return {
                question: parts[0].replace('Q: ', '').trim(),
                answer: parts[1] ? parts[1].trim() : 'No answer provided.'
            };
        });
    };

    const faqs = parseFAQ(faqContent);

    return (
        <section className="faq-section p-4 my-4 bg-white rounded-lg shadow-md">
            <h2 className="section-title">Frequently asked questions for Paracetamol</h2>
            {faqs.length > 0 ? (
                faqs.map((faq, index) => (
                    <div key={index} className="faq-item" style={{ marginBottom: '15px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#007bff', margin: '0 0 5px 0' }}>Q: {faq.question}</h3>
                        <p style={{ fontSize: '16px', color: '#555', margin: '0' }}>A: {faq.answer}</p>
                    </div>
                ))
            ) : (
                <p>No FAQs available for this product.</p>
            )}
        </section>
    );
};


// Component: Common Medicines Section
const CommonMedicines = ({ commonMedicines }) => {
  return (
    <section className="common-medicines p-4 my-4 bg-white rounded-lg shadow-md">
      <h2 className="section-title">Common medicines</h2>
      <div className="common-medicines-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        {commonMedicines.map((medicine) => (
          <div key={medicine.id} className="medicine-card" style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fdfdfd', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <img src={medicine.image_url} alt={medicine.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderBottom: '1px solid #eee' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 5px 0', color: '#333' }}>{medicine.name}</h3>
              <p style={{ fontSize: '14px', color: '#777', margin: '0 0 10px 0' }}>{medicine.category}</p>
              <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#007bff', margin: '0 0 10px 0' }}>Rs. {medicine.price}</p>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: i < 4 ? '#FFD700' : '#ccc', fontSize: '16px' }}>&#9733;</span> // Star icon
                ))}
                <span style={{ fontSize: '14px', color: '#777', marginLeft: '5px' }}>4/5 ratings</span>
              </div>
              <button style={{ backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', width: '100%' }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


// Component: Reviews Section
const ReviewsSection = ({ reviews }) => {
  return (
    <section className="reviews-section p-4 my-4 bg-white rounded-lg shadow-md">
      <h2 className="section-title">Ratings & Review</h2>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <div key={review.id} className="review-item" style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: i < review.rating ? '#FFD700' : '#ccc', fontSize: '18px' }}>&#9733;</span>
              ))}
              <span style={{ fontSize: '14px', color: '#777', marginLeft: '10px' }}>by {review.author} on {new Date(review.created_at).toLocaleDateString()}</span>
            </div>
            <p style={{ fontSize: '16px', color: '#444', margin: '0' }}>{review.comment}</p>
          </div>
        ))
      ) : (
        <p>No reviews available yet.</p>
      )}
    </section>
  );
};


// Component: Disclaimer Section
const Disclaimer = () => (
  <section className="disclaimer p-4 my-4 bg-white rounded-lg shadow-md">
    <h2 className="section-title" style={{ fontSize: '20px' }}>Disclaimer</h2>
    <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
      The information provided herein is for informational purposes only and not intended for use as substitute for professional medical advice. It is recommended to consult a qualified healthcare professional before making any health-related decisions or for any guidance on a specific medical condition. Physicians may vary on recommended dosage and actions so please consult a medical professional for guidance. The content provided is based on general medical knowledge and is subject to change. Medingen does not guarantee the accuracy, completeness, or timeliness of the information. Users are advised to verify information with their healthcare provider or other reliable sources. Medingen does not endorse any specific products or treatments. Always prioritize your health and consult a medical professional for any query pertaining to medicine.
    </p>
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: '20px', padding: '10px', borderTop: '1px solid #eee' }}>
      <img src="https://placehold.co/100x40/ccc/000?text=AppStore" alt="App Store" style={{ height: '40px' }} />
      <img src="https://placehold.co/100x40/ccc/000?text=GooglePlay" alt="Google Play" style={{ height: '40px' }} />
    </div>
  </section>
);


// Component: Footer
const Footer = () => (
  <footer style={{ backgroundColor: '#222', color: '#fff', padding: '40px 20px', fontSize: '14px' }}>
    <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '20px' }}>
      <div style={{ flex: '1 1 200px' }}>
        <h3 style={{ color: '#007bff', marginBottom: '15px' }}>Medingen</h3>
        <p>&copy; 2023 Medingen. All rights reserved.</p>
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <h4 style={{ marginBottom: '10px' }}>Website</h4>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>About Us</a></li>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Contact Us</a></li>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Careers</a></li>
        </ul>
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <h4 style={{ marginBottom: '10px' }}>Follow Us</h4>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Facebook</a></li>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Twitter</a></li>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>LinkedIn</a></li>
        </ul>
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <h4 style={{ marginBottom: '10px' }}>More</h4>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Terms & Conditions</a></li>
          <li><a href="#" style={{ textDecoration: 'none', color: '#ccc' }}>Privacy Policy</a></li>
        </ul>
      </div>
    </div>
  </footer>
);


// Component: Login Page
const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(username, password);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <div style={{ padding: '40px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '90%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '25px', color: '#333' }}>Login to Medingen</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
            required
          />
          <button
            type="submit"
            style={{ padding: '12px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '18px', cursor: 'pointer', transition: 'background-color 0.3s ease' }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
          <p style={{ fontSize: '14px', color: '#777', marginTop: '15px' }}>
            <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Forgot Password?</a>
          </p>
        </form>
        <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
          <p style={{ fontSize: '14px', color: '#777' }}>
            Don't have an account? <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};


// Main App Component
const App = () => {
  const { token, isAuthenticated } = useAuth(); // Use the auth hook here
  const [mainProduct, setMainProduct] = useState(null);
  const [saltContent, setSaltContent] = useState(null);
  const [commonMedicines, setCommonMedicines] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Provide the auth context to all children
  const authProps = useAuth(); // Re-initialize hook to pass down all its properties

  useEffect(() => {
    const fetchData = async () => {
      if (!authProps.isAuthenticated || !authProps.token) {
        setLoading(false);
        return; // Wait for authentication
      }

      setLoading(true);
      setError(null);
      try {
        const headers = { 'x-access-token': authProps.token };

        // Fetch all products
        const productsResponse = await axios.get(`${API_BASE_URL}/products`, { headers });
        const allProducts = productsResponse.data;

        // Find main product (assuming ID 1 is the main product as per SQL data)
        const main = allProducts.find(p => p.type === 'main' || p.id === 1);
        setMainProduct(main);

        // Filter common medicines (excluding the main product)
        const common = allProducts.filter(p => p.type === 'common' && p.id !== 1);
        setCommonMedicines(common);

        if (main) {
          // Fetch salt content for the main product
          const saltResponse = await axios.get(`${API_BASE_URL}/salt_content/${main.id}`, { headers });
          setSaltContent(saltResponse.data);

          // Fetch reviews for the main product
          const reviewsResponse = await axios.get(`${API_BASE_URL}/reviews/${main.id}`, { headers });
          setReviews(reviewsResponse.data);
        }

      } catch (err) {
        setError('Failed to load data. Please check your network or try logging in again.');
        console.error('API Error:', err);
        // Clear token if it's an auth error to force re-login
        if (err.response && err.response.status === 401) {
            authProps.logout();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [authProps.isAuthenticated, authProps.token]); // Re-run when authentication state or token changes

  if (!authProps.isAuthenticated) {
    return (
      <AuthContext.Provider value={authProps}>
        <GlobalStyle />
        <LoginPage />
      </AuthContext.Provider>
    );
  }

  if (loading) {
    return (
      <AuthContext.Provider value={authProps}>
        <GlobalStyle />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px' }}>
          Loading product data...
        </div>
      </AuthContext.Provider>
    );
  }

  if (error) {
    return (
      <AuthContext.Provider value={authProps}>
        <GlobalStyle />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'red', textAlign: 'center' }}>
          <h2>Error: {error}</h2>
          <p>Please ensure the Flask API is running and you are logged in.</p>
        </div>
      </AuthContext.Provider>
    );
  }


  return (
    <AuthContext.Provider value={authProps}>
      <GlobalStyle />
      <Header />
      <main className="container">
        {mainProduct && <ProductDetails product={mainProduct} saltContent={saltContent} />}
        {mainProduct && mainProduct.faq && <FAQSection faqContent={mainProduct.faq} />}
        {commonMedicines.length > 0 && <CommonMedicines commonMedicines={commonMedicines} />}
        {reviews.length > 0 && <ReviewsSection reviews={reviews} />}
        <Disclaimer />
      </main>
      <Footer />
    </AuthContext.Provider>
  );
};

export default App;
