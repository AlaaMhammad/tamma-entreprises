import { ChevronRight, Calendar, User, ArrowLeft, Clock } from 'lucide-react';

interface BlogPageProps {
  onNavigateToHome: () => void;
  onNavigateToPost: (postId: number) => void;
}

export function BlogPage({ onNavigateToHome, onNavigateToPost }: BlogPageProps) {
  const blogPosts = [
    {
      id: 1,
      title: 'تطوير تطبيقات الجوال الحديثة: كيف نبني TAMMA ENTREPRISES',
      excerpt: 'اكتشف كيف تم تطوير تطبيق TAMMA ENTREPRISES باستخدام أحدث تقنيات React وTypeScript، وكيف ساهمت Hoska Dev في إنشاء حل سياحي متكامل يجمع بين الأداء العالي وتجربة المستخدم المتميزة...',
      author: 'فريق Hoska Dev',
      date: '5 فبراير 2026',
      readTime: '8 دقائق',
      image: '💻',
      category: 'تطوير تطبيقات'
    },
    {
      id: 2,
      title: 'أهمية تجربة المستخدم في تطبيقات السياحة الرقمية',
      excerpt: 'تجربة المستخدم هي العامل الحاسم في نجاح أي تطبيق سياحي. تعرف على كيفية تصميم واجهات مستخدم سلسة وجذابة تجعل عملية الحجز ممتعة وسهلة، مع أمثلة عملية من تطبيق TAMMA ENTREPRISES...',
      author: 'فريق التصميم - Hoska Dev',
      date: '3 فبراير 2026',
      readTime: '7 دقائق',
      image: '🎨',
      category: 'تصميم UI/UX'
    },
    {
      id: 3,
      title: 'التحول الرقمي للأعمال: من الفكرة إلى التطبيق',
      excerpt: 'كيف تحول فكرتك إلى تطبيق ناجح؟ رحلة TAMMA ENTREPRISES من مجرد فكرة لخدمة سياحية محلية إلى منصة رقمية متكاملة. استراتيجيات وخطوات عملية مع Hoska Dev لبناء مشروعك الرقمي...',
      author: 'إدارة المشاريع - Hoska Dev',
      date: '1 فبراير 2026',
      readTime: '9 دقائق',
      image: '🚀',
      category: 'ريادة أعمال'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50" dir="rtl">
      {/* Navigation Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onNavigateToHome}
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl shadow-lg">
              🧭
            </div>
            <div>
              <h1 className="font-bold text-gray-800">مدونة TAMMA</h1>
              <p className="text-xs text-gray-600">مقالات تقنية وسياحية</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">مدونة TAMMA</h1>
          <p className="text-xl text-gray-600">
            مقالات تقنية عن تطوير التطبيقات والتحول الرقمي والسياحة الذكية
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-cyan-100 hover:border-pink-200 transition-all hover:shadow-2xl group cursor-pointer"
              onClick={() => onNavigateToPost(post.id)}
            >
              <div className="bg-gradient-to-br from-cyan-400 to-pink-500 h-48 flex items-center justify-center text-6xl">
                {post.image}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-cyan-400 to-pink-500 text-white text-xs rounded-full">
                    {post.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <button className="mt-4 w-full bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white py-2 rounded-xl transition-all flex items-center justify-center gap-2 text-sm font-medium">
                  <span>اقرأ المزيد</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hoska Dev CTA Section */}
      <section className="bg-gradient-to-br from-cyan-400 to-pink-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              هل تحتاج لتطوير تطبيقك؟
            </h2>
            <p className="text-cyan-100 text-lg mb-8">
              فريق Hoska Dev متخصص في تطوير التطبيقات والمواقع الإلكترونية بأحدث التقنيات
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl font-medium"
            >
              <span>تواصل مع Hoska Dev</span>
              <ArrowLeft className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2026 TAMMA ENTREPRISES. جميع الحقوق محفوظة.</p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm"
            >
              <span>تطوير بواسطة</span>
              <span className="font-bold">Hoska Dev</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
