import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Lock, Chrome, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState, useCallback, useEffect } from "react";

// Types
interface LoginForm {
  email: string;
  password: string;
}

interface ValidationErrors {
  email?: string;
  password?: string;
}

interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export default function Login() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "البريد الإلكتروني غير صالح";
    }

    if (!formData.password) {
      newErrors.password = "كلمة المرور مطلوبة";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "كلمة المرور يجب أن تكون 8 أحرف على الأقل";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Handle input changes
  const handleInputChange = useCallback((field: keyof LoginForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    if (generalError) {
      setGeneralError("");
    }
  }, [errors, generalError]);

  // Authentication function
  const authenticateUser = async (email: string, password: string): Promise<User | null> => {
    // محاكاة للاتصال بقاعدة البيانات أو API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // التحقق من بيانات المدير
    if (email === "admin@example.com" && password === "admin123") {
      return {
        id: 1,
        email: "admin@example.com",
        name: "مدير النظام",
        role: "admin"
      };
    }
    
    // التحقق من بيانات المستخدم العادي
    if (email === "user@example.com" && password === "user123") {
      return {
        id: 2,
        email: "user@example.com",
        name: "مستخدم عادي",
        role: "user"
      };
    }
    
    // يمكنك إضافة المزيد من المستخدمين هنا
    
    return null;
  };

  // Form submission
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const user = await authenticateUser(formData.email, formData.password);
      
      if (user) {
        // حفظ بيانات المستخدم في localStorage أو context
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // توجيه المستخدم بناءً على الدور
        if (user.role === 'admin') {
          setLocation("/admin/dashboard");
        } else {
          setLocation("/user/dashboard");
        }
      } else {
        setGeneralError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      }
    } catch (error) {
      setGeneralError("فشل تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setGeneralError("");

    try {
      // Simulate Google OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // في التطبيق الحقيقي، سيتم الحصول على بيانات المستخدم من Google
      const mockUser: User = {
        id: 3,
        email: "googleuser@example.com",
        name: "مستخدم جوجل",
        role: "user" // المستخدمين من جوجل يكونوا مستخدمين عاديين افتراضياً
      };
      
      localStorage.setItem('currentUser', JSON.stringify(mockUser));
      setLocation("/user/dashboard");
    } catch (error) {
      setGeneralError("فشل تسجيل الدخول عبر جوجل. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        const form = document.querySelector('form');
        form?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center py-12 px-4"
      role="main"
      aria-label="صفحة تسجيل الدخول"
    >
      <Card className="w-full max-w-md p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            تسجيل الدخول
          </h1>
          <p className="text-slate-600">مرحباً بعودتك إلى الحراج الملكي</p>
        </div>

        {generalError && (
          <div 
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center"
            role="alert"
            aria-live="polite"
          >
            {generalError}
          </div>
        )}

        <form 
          onSubmit={handleLogin} 
          className="space-y-4 mb-6"
          noValidate
        >
          <div>
            <label 
              htmlFor="email"
              className="block text-sm font-semibold mb-2 text-slate-700"
            >
              البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                  errors.email 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-slate-300 focus:ring-amber-700'
                }`}
                disabled={isLoading}
                aria-describedby={errors.email ? "email-error" : undefined}
                aria-invalid={!!errors.email}
                autoComplete="email"
                required
              />
              <Mail className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
            </div>
            {errors.email && (
              <p 
                id="email-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label 
              htmlFor="password"
              className="block text-sm font-semibold mb-2 text-slate-700"
            >
              كلمة المرور
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                  errors.password 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-slate-300 focus:ring-amber-700'
                }`}
                disabled={isLoading}
                aria-describedby={errors.password ? "password-error" : undefined}
                aria-invalid={!!errors.password}
                autoComplete="current-password"
                required
              />
              <Lock className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute left-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p 
                id="password-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.password}
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
            aria-label={isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin ml-2" />
                جاري التسجيل...
              </>
            ) : (
              "دخول"
            )}
          </Button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">أو</span>
          </div>
        </div>

        <Button
          onClick={handleGoogleLogin}
          variant="outline"
          className="w-full flex items-center justify-center gap-2 py-3 border-slate-300 hover:bg-slate-50 transition-colors disabled:opacity-50"
          disabled={isLoading}
          aria-label="تسجيل الدخول باستخدام جوجل"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Chrome className="w-5 h-5" />
          )}
          دخول عبر جوجل
        </Button>

        <div className="mt-6 text-center">
          <p className="text-slate-600">
            ليس لديك حساب؟{" "}
            <Link href="/signup">
              <a 
                className="text-amber-700 hover:text-amber-800 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
                aria-label="إنشاء حساب جديد"
              >
                إنشاء حساب
              </a>
            </Link>
          </p>
        </div>

        {/* معلومات تجريبية للمطور */}
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800 text-center">
            <strong>بيانات تجريبية:</strong><br />
            المدير: admin@example.com / admin123<br />
            المستخدم: user@example.com / user123
          </p>
        </div>
      </Card>
    </div>
  );
}