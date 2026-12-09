import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Map, Compass, Car, Briefcase, Users, Minus, Plus, Calendar, Clock, MapPin, FileText, Check, ChevronRight } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'city-tours' ? 'جولات في المدينة' : 
    serviceType === 'day-trips' ? 'رحلات يومية' : 
    serviceType === 'private-guide' ? 'مرشد خاص' :
    serviceType === 'transportation' ? 'خدمات النقل' :
    'حجوزات جماعية';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'city-tours':
        return <Map className="w-8 h-8 text-white" />;
      case 'day-trips':
        return <Compass className="w-8 h-8 text-white" />;
      case 'private-guide':
        return <Users className="w-8 h-8 text-white" />;
      case 'transportation':
        return <Car className="w-8 h-8 text-white" />;
      case 'group-bookings':
        return <Briefcase className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'city-tours' ? ['3 ساعات', '4 ساعات', '5 ساعات'] :
    serviceType === 'day-trips' ? ['8 ساعات', '10 ساعات', '12 ساعة'] :
    serviceType === 'private-guide' ? ['نصف يوم', 'يوم كامل', 'يومان'] :
    serviceType === 'transportation' ? ['ساعة واحدة', '3 ساعات', '5 ساعات'] :
    ['4 ساعات', 'يوم كامل', 'يومان'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'city-tours') {
      basePrice = 150;
      if (formData.duration === '4 ساعات') basePrice = 180;
      if (formData.duration === '5 ساعات') basePrice = 220;
    } else if (serviceType === 'day-trips') {
      basePrice = 300;
      if (formData.duration === '10 ساعات') basePrice = 350;
      if (formData.duration === '12 ساعة') basePrice = 400;
    } else if (serviceType === 'private-guide') {
      basePrice = 250;
      if (formData.duration === 'يوم كامل') basePrice = 450;
      if (formData.duration === 'يومان') basePrice = 800;
    } else if (serviceType === 'transportation') {
      basePrice = 100;
      if (formData.duration === '3 ساعات') basePrice = 250;
      if (formData.duration === '5 ساعات') basePrice = 400;
    } else if (serviceType === 'group-bookings') {
      basePrice = 120;
      if (formData.duration === 'يوم كامل') basePrice = 200;
      if (formData.duration === 'يومان') basePrice = 350;
    }
    
    const subtotal = basePrice * formData.numberOfPeople;
    const tax = subtotal * 0.15;
    const totalPrice = subtotal + tax;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.duration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.duration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('يجب أن يكون عدد الأشخاص على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.pickupLocation,
      numberOfPeople: formData.numberOfPeople,
      duration: formData.duration,
      notes: formData.notes,
      price: formData.price
    });
  };

  const canProceedToStep2 = formData.numberOfPeople > 0 && formData.duration;
  const canProceedToStep3 = canProceedToStep2 && formData.date && formData.time;
  const canSubmit = canProceedToStep3 && formData.pickupLocation;

  const steps = [
    { num: 1, title: 'التفاصيل', icon: Users },
    { num: 2, title: 'الموعد', icon: Calendar },
    { num: 3, title: 'التأكيد', icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-400 to-pink-500 p-6 rounded-b-3xl shadow-xl">
        <button
          onClick={onCancel}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            {getServiceIcon()}
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">{serviceName}</h2>
            <p className="text-cyan-100 text-sm">احجز جولتك الآن</p>
          </div>
          {formData.price > 0 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
              <p className="text-xs text-cyan-100">الإجمالي</p>
              <p className="text-xl font-bold text-white">{formData.price} ر.س</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="px-4 py-6">
        <div className="relative flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="flex flex-col items-center flex-1 relative">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                    currentStep >= step.num
                      ? 'bg-gradient-to-br from-cyan-400 to-pink-500 shadow-lg scale-110'
                      : 'bg-white/60 backdrop-blur-sm border-2 border-cyan-200'
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${
                      currentStep >= step.num ? 'text-white' : 'text-gray-400'
                    }`}
                  />
                </div>
                <p className={`text-xs mt-2 ${currentStep >= step.num ? 'text-cyan-600 font-medium' : 'text-gray-500'}`}>
                  {step.title}
                </p>
                
                {index < steps.length - 1 && (
                  <div className={`absolute top-8 right-[-50%] w-full h-1 rounded-full transition-all ${
                    currentStep > step.num ? 'bg-gradient-to-r from-cyan-400 to-pink-500' : 'bg-gray-200'
                  }`} style={{ zIndex: -1 }}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 space-y-5">
        {/* Step 1: Details */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <Plus className="w-5 h-5 text-cyan-600" />
                </div>
                <h3 className="text-gray-800 font-bold">عدد الأشخاص</h3>
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                  className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Minus className="w-6 h-6 text-white" />
                </button>
                
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-50 to-pink-50 rounded-2xl flex items-center justify-center border-2 border-cyan-200">
                  <span className="text-4xl font-bold text-cyan-600">{formData.numberOfPeople}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
                  className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Plus className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-gray-800 font-bold">مدة الجولة</h3>
              </div>
              
              <div className="space-y-3">
                {durations.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData({ ...formData, duration: dur })}
                    className={`w-full p-4 rounded-xl transition-all ${
                      formData.duration === dur
                        ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white shadow-lg'
                        : 'bg-pink-50 text-gray-700 hover:bg-pink-100 border-2 border-pink-200'
                    }`}
                  >
                    <span className="font-medium">{dur}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => canProceedToStep2 && setCurrentStep(2)}
              disabled={!canProceedToStep2}
              className={`w-full py-4 rounded-2xl font-medium transition-all shadow-lg ${
                canProceedToStep2
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              التالي: اختر الموعد
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                </div>
                <h3 className="text-gray-800 font-bold">التاريخ</h3>
              </div>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-4 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all bg-white"
                required
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-gray-800 font-bold">الوقت</h3>
              </div>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-4 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all bg-white"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="flex-1 py-4 rounded-2xl font-medium transition-all bg-white border-2 border-cyan-300 text-cyan-600 hover:bg-cyan-50"
              >
                السابق
              </button>
              <button
                type="button"
                onClick={() => canProceedToStep3 && setCurrentStep(3)}
                disabled={!canProceedToStep3}
                className={`flex-1 py-4 rounded-2xl font-medium transition-all shadow-lg ${
                  canProceedToStep3
                    ? 'bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                التالي: التأكيد
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cyan-600" />
                </div>
                <h3 className="text-gray-800 font-bold">نقطة الانطلاق</h3>
              </div>
              <textarea
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                placeholder="أدخل نقطة الانطلاق (الفندق، المنزل، موقع محدد)..."
                rows={3}
                className="w-full p-4 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all resize-none bg-white"
                required
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-gray-800 font-bold">ملاحظات إضافية (اختياري)</h3>
              </div>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="أي ملاحظات أو طلبات خاصة..."
                rows={3}
                className="w-full p-4 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all resize-none bg-white"
              />
            </div>

            {/* Summary */}
            <div className="bg-gradient-to-br from-cyan-50 to-pink-50 rounded-2xl p-6 border-2 border-cyan-200">
              <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-cyan-600" />
                ملخص الحجز
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الخدمة:</span>
                  <span className="text-gray-900 font-medium">{serviceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد الأشخاص:</span>
                  <span className="text-gray-900 font-medium">{formData.numberOfPeople} أشخاص</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">المدة:</span>
                  <span className="text-gray-900 font-medium">{formData.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">التاريخ:</span>
                  <span className="text-gray-900 font-medium">{formData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الوقت:</span>
                  <span className="text-gray-900 font-medium">{formData.time}</span>
                </div>
                <div className="pt-3 border-t-2 border-cyan-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">الإجمالي (شامل ضريبة 15%):</span>
                    <span className="text-2xl font-bold text-cyan-600">{formData.price} ر.س</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">الدفع نقداً عند بدء الجولة</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="flex-1 py-4 rounded-2xl font-medium transition-all bg-white border-2 border-cyan-300 text-cyan-600 hover:bg-cyan-50"
              >
                السابق
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className={`flex-1 py-4 rounded-2xl font-medium transition-all shadow-lg ${
                  canSubmit
                    ? 'bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                تأكيد الحجز
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
