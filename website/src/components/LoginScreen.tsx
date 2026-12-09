import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ChevronRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  onBackToWebsite?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBackToWebsite }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@tammaentreprises.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back to Website Button */}
        {onBackToWebsite && (
          <div className="mb-6">
            <button
              onClick={onBackToWebsite}
              className="flex items-center gap-2 text-gray-700 hover:text-cyan-600 transition-colors group"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span>العودة للموقع</span>
            </button>
          </div>
        )}
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-6xl">🧭</span>
              </div>
            </div>
          </div>
          <h1 className="text-gray-800 mb-2">TAMMA ENTREPRISES</h1>
          <p className="text-gray-600">مرشد محلي للسياح</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-cyan-50 to-pink-50 border-2 border-pink-200 rounded-2xl p-4 animate-fade-in">
                <div className="flex items-center gap-2 text-pink-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-600" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@tammaentreprises.shop"
                className="w-full bg-cyan-50 rounded-xl py-4 px-4 border-2 border-cyan-200 focus:border-cyan-500 focus:outline-none transition-all text-gray-700"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-600" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-cyan-50 rounded-xl py-4 px-4 border-2 border-cyan-200 focus:border-cyan-500 focus:outline-none transition-all text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cyan-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500" 
                />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-pink-600 hover:text-pink-700 font-medium transition-colors" 
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Or Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1">
            <div className="w-full border-t-2 border-cyan-200"></div>
          </div>
          <div>
            <span className="px-4 bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 text-gray-500 text-sm font-medium">أو</span>
          </div>
          <div className="flex-1">
            <div className="w-full border-t-2 border-cyan-200"></div>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm mb-6">
            ليس لديك حساب؟{' '}
            <button 
              onClick={onSignUp}
              className="text-pink-600 hover:text-pink-700 font-medium transition-colors" 
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}