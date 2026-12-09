import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';
import { BlogPost1 } from './components/BlogPost1';
import { BlogPost2 } from './components/BlogPost2';
import { BlogPost3 } from './components/BlogPost3';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = '🧭 TAMMA ENTREPRISES - مرشد محلي للسياح';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🧭</text></svg>";
  document.head.appendChild(link);
}

export type ServiceType = 'city-tours' | 'day-trips' | 'private-guide' | 'transportation' | 'group-bookings';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  duration?: string;
  notes?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'city-tours',
    date: '2024-12-15',
    time: '09:00',
    address: 'فندق الفيصلية، الرياض',
    status: 'pending',
    price: 350,
    numberOfPeople: 4,
    duration: '4 ساعات',
    notes: 'نريد زيارة المتحف الوطني'
  },
  {
    id: '2',
    serviceType: 'day-trips',
    date: '2024-12-10',
    time: '08:00',
    address: 'حافة العالم',
    status: 'completed',
    price: 800,
    numberOfPeople: 6,
    duration: '8 ساعات'
  },
  {
    id: '3',
    serviceType: 'private-guide',
    date: '2024-12-18',
    time: '10:00',
    address: 'الدرعية التاريخية',
    status: 'pending',
    price: 500,
    numberOfPeople: 2,
    duration: '5 ساعات',
    notes: 'نريد مرشد يتحدث الإنجليزية'
  },
  {
    id: '4',
    serviceType: 'transportation',
    date: '2024-12-05',
    time: '14:00',
    address: 'مطار الملك خالد الدولي',
    status: 'completed',
    price: 200,
    numberOfPeople: 3,
    duration: '1 ساعة'
  },
  {
    id: '5',
    serviceType: 'group-bookings',
    date: '2024-12-20',
    time: '07:00',
    address: 'محمية الإمام تركي بن عبدالله',
    status: 'in-progress',
    price: 1500,
    numberOfPeople: 15,
    duration: '6 ساعات',
    notes: 'نحتاج حافلة كبيرة'
  },
  {
    id: '6',
    serviceType: 'city-tours',
    date: '2024-11-28',
    time: '16:00',
    address: 'برج المملكة',
    status: 'completed',
    price: 400,
    numberOfPeople: 5,
    duration: '3 ساعات'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@tammaentreprises.shop';

type ViewType = 'landing' | 'blog' | 'blog-post-1' | 'blog-post-2' | 'blog-post-3' | 'app';
type AppScreenType = 'login' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<AppScreenType>('login');
  const [previousScreen, setPreviousScreen] = useState<string>('login');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentView('app');
      setCurrentScreen('home');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('app');
    setCurrentScreen('home');
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('app');
    setCurrentScreen('home');
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('orders');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('landing');
    setCurrentScreen('login');
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    setIsLoggedIn(false);
    setCurrentView('landing');
    setCurrentScreen('login');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // Landing Page and Blog Views
  if (currentView === 'landing') {
    return (
      <LandingPage
        onNavigateToApp={() => {
          setCurrentView('app');
          setCurrentScreen('login');
        }}
        onNavigateToBlog={() => setCurrentView('blog')}
      />
    );
  }

  if (currentView === 'blog') {
    return (
      <BlogPage
        onNavigateToHome={() => setCurrentView('landing')}
        onNavigateToPost={(postId) => {
          if (postId === 1) setCurrentView('blog-post-1');
          else if (postId === 2) setCurrentView('blog-post-2');
          else if (postId === 3) setCurrentView('blog-post-3');
        }}
      />
    );
  }

  if (currentView === 'blog-post-1') {
    return <BlogPost1 onNavigateBack={() => setCurrentView('blog')} />;
  }

  if (currentView === 'blog-post-2') {
    return <BlogPost2 onNavigateBack={() => setCurrentView('blog')} />;
  }

  if (currentView === 'blog-post-3') {
    return <BlogPost3 onNavigateBack={() => setCurrentView('blog')} />;
  }

  // App Views
  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('login');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('login');
          setCurrentScreen('terms');
        }}
        onBackToWebsite={() => setCurrentView('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-cyan-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-cyan-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-cyan-400 to-cyan-500 shadow-lg scale-110'
                  : 'bg-cyan-100 group-hover:bg-cyan-200'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-cyan-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-cyan-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg scale-110'
                  : 'bg-pink-100 group-hover:bg-pink-200'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-pink-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-pink-600 font-medium'
                  : 'text-gray-600'
              }`}>
                احجز الآن
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-pink-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-cyan-400 to-cyan-500 shadow-lg scale-110'
                  : 'bg-cyan-100 group-hover:bg-cyan-200'
              }`}>
                <Calendar className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-cyan-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-cyan-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg scale-110'
                  : 'bg-pink-100 group-hover:bg-pink-200'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-pink-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-pink-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {(currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-pink-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
