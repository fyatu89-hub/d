
import React, { useState, useEffect } from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { CartProvider } from './context/CartContext';
import { View, Page } from './types';

import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import PageView from './components/PageView';
import ChatbotWidget from './components/ChatbotWidget';
import { useTheme } from './hooks/useTheme';


const AppContent: React.FC = () => {
  const [view, setView] = useState<View>({ type: 'home' });
  const { products, pages, isLoggedIn, headerSettings } = useAdmin();

  // Initialize theme hook to set theme class on root element
  useTheme();
  
  useEffect(() => {
    // If user is logged out, redirect from admin dashboard to login page
    if (!isLoggedIn && view.type === 'adminDashboard') {
      setView({ type: 'adminLogin' });
    }
  }, [isLoggedIn, view.type]);
  
  useEffect(() => {
    if (headerSettings.faviconUrl) {
        let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.getElementsByTagName('head')[0].appendChild(link);
        }
        link.href = headerSettings.faviconUrl;
    }
  }, [headerSettings.faviconUrl]);

  const navigate = (newView: View) => {
    window.scrollTo(0, 0);
    // Special case for page slugs
    if (newView.type === 'page' && typeof newView.data === 'string') {
        const pageData = pages.find(p => p.slug === newView.data);
        if (pageData) {
            setView({ type: 'page', data: pageData });
        } else {
            setView({ type: 'home' }); // Fallback to home if slug not found
        }
    } else {
       setView(newView);
    }
  };
  
  const renderView = () => {
    switch (view.type) {
      case 'home':
        return <ProductList products={products} onProductClick={(p) => navigate({ type: 'productDetail', data: p })} />;
      case 'productDetail':
        return <ProductDetail product={view.data} onBack={() => navigate({ type: 'home' })} />;
      case 'cart':
        return <CartView onContinueShopping={() => navigate({ type: 'home' })} onCheckout={() => navigate({ type: 'checkout' })}/>;
      case 'checkout':
        return <CheckoutView onBackToHome={() => navigate({ type: 'home' })}/>;
      case 'page':
        // FIX: The view.data for a 'page' view can be a Page object or a string slug.
        // The PageView component requires a Page object. This type guard ensures that
        // we handle the string case, even though the `navigate` function's logic
        // should prevent this state from being rendered.
        if (typeof view.data === 'string') {
          // Fallback to home view if data is a string, as it's an unexpected state.
          return <ProductList products={products} onProductClick={(p) => navigate({ type: 'productDetail', data: p })} />;
        }
        return <PageView page={view.data} onBack={() => navigate({ type: 'home' })} />;
      case 'adminLogin':
        return <AdminLogin onLoginSuccess={() => navigate({ type: 'adminDashboard' })} />;
      case 'adminDashboard':
        return <AdminDashboard navigateToStore={() => navigate({type: 'home'})} />;
      case 'category':
        const filteredProducts = products.filter(p => p.category === view.data);
        return <ProductList products={filteredProducts} onProductClick={(p) => navigate({ type: 'productDetail', data: p })} />;
      default:
        return <ProductList products={products} onProductClick={(p) => navigate({ type: 'productDetail', data: p })} />;
    }
  };

  const isStoreView = view.type !== 'adminLogin' && view.type !== 'adminDashboard';

  if (!isStoreView) {
    return renderView();
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100" dir="rtl">
      <Header onNavigate={navigate} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      <Footer onNavigate={navigate} />
      <ChatbotWidget />
    </div>
  );
};


const App: React.FC = () => {
  return (
    <AdminProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AdminProvider>
  );
};

export default App;