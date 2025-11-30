import { useState, useCallback, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { debounce } from "lodash";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  Mail,
  Lock,
  User,
  Chrome,
  Eye,
  EyeOff,
  Loader2,
  Shield,
  AlertTriangle,
  CheckCircle,
  Camera,
  MapPin,
  Upload,
  X
} from "lucide-react";

// Types
interface SignUpForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  agreeToTerms: boolean;
  profileImage?: string;
  governorate: string;
  district: string;
  location?: {
    lat: number;
    lng: number;
  };
}

interface ValidationErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phone?: string;
  agreeToTerms?: string;
  profileImage?: string;
  governorate?: string;
  district?: string;
  location?: string;
}

interface SecurityConfig {
  maxAttempts: number;
  lockoutTime: number;
  passwordMinLength: number;
  nameMinLength: number;
  nameMaxLength: number;
  maxImageSize: number;
}

// Yemen Governorates and Districts
const YEMEN_GOVERNORATES: { [key: string]: string[] } = {
  "صنعاء": ["صنعاء القديمة", "التحرير", "الصافية", "السبعين", "معين", "الوحدة"],
  "عدن": ["المعلا", "التواهي", "خور مكسر", "الشيخ عثمان", "المنصورة", "دار سعد"],
  "تعز": ["المدينة", "القاهرة", "صالة", "المظفر", "المسراخ", "شرعب"],
  "الحديدة": ["الميناء", "الحالي", "الحوك", "التحيتا", "باجل", "الزهرة"],
  "إب": ["المدينة", "الظهار", "الجامعة", "السياني", "العدين", "الرضمة"],
  "مأرب": ["مدينة مأرب", "صرواح", "مجزر", "رحبة", "العبدية"],
  "الجوف": ["الحزم", "الخب", "الغيل", "برط العنان", "خراب المراشي"],
  "المهرة": ["الغيضة", "قشن", "حوف", "شحن", "منعر"],
  "حضرموت": ["المكلا", "الشحر", "الغيضة", "دوعن", "بروم ميفع", "الريدة"],
  "شبوة": ["عتق", "مرخة", "الروضة", "بيحان", "عتق", "ميفعة"],
  "لحج": ["الحوطة", "تبن", "ردفان", "المضاربة", "يافع"],
  "أبين": ["زنجبار", "خنفر", "لودر", "رصد", "سرار"],
  "الضالع": ["الضالع", "دمت", "الازارق", "الجعفري", "السلام"],
  "البيضاء": ["البيضاء", "الرضاع", "الصومعة", "الزاهر", "ناطع"],
  "ذمار": ["ذمار", "الحدا", "جبلة", "وصاب", "عتام"],
  "ريمة": ["الجبين", "الظاهر", "بلاد الطعام", "مزهر", "كسمة"],
  "صعدة": ["صعدة", "كتاف", "رازح", "شداء", "سحار"],
  "حجة": ["حجة", "كحلان", "شهارة", "أسلم", "مبين"],
  "المحويت": ["المحويت", "الطويل", "خارف", "حفاش", "ملحان"],
  "عمران": ["عمران", "السودة", "السود", "ريدة", "ثلا"]
};

// Security configuration
const SECURITY_CONFIG: SecurityConfig = {
  maxAttempts: 5,
  lockoutTime: 15 * 60 * 1000,
  passwordMinLength: 8,
  nameMinLength: 2,
  nameMaxLength: 50,
  maxImageSize: 5 * 1024 * 1024
};

// Password strength levels
const PASSWORD_STRENGTH_LEVELS = {
  weak: { color: "text-red-500", bg: "bg-red-500", text: "ضعيف" },
  medium: { color: "text-yellow-500", bg: "bg-yellow-500", text: "متوسط" },
  strong: { color: "text-green-500", bg: "bg-green-500", text: "قوي" },
  veryStrong: { color: "text-emerald-500", bg: "bg-emerald-500", text: "قوي جداً" }
};

// Custom hook for validation
const useValidation = () => {
  const validateName = useCallback(
    (name: string): { valid: boolean; error?: string } => {
      if (!name.trim()) {
        return { valid: false, error: "الاسم الكامل مطلوب" };
      }

      if (name.length < SECURITY_CONFIG.nameMinLength) {
        return { valid: false, error: `الاسم يجب أن يكون ${SECURITY_CONFIG.nameMinLength} أحرف على الأقل` };
      }

      if (name.length > SECURITY_CONFIG.nameMaxLength) {
        return { valid: false, error: `الاسم يجب أن يكون أقل من ${SECURITY_CONFIG.nameMaxLength} حرف` };
      }

      if (!/^[\p{L}\s]+$/u.test(name)) {
        return { valid: false, error: "الاسم يمكن أن يحتوي على أحرف ومسافات فقط" };
      }

      return { valid: true };
    },
    []
  );

  const validateEmail = useCallback(
    (email: string): { valid: boolean; error?: string } => {
      if (!email.trim()) {
        return { valid: false, error: "البريد الإلكتروني مطلوب" };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return { valid: false, error: "البريد الإلكتروني غير صالح" };
      }

      if (email.length > 254) {
        return { valid: false, error: "البريد الإلكتروني طويل جداً" };
      }

      const disposableDomains = ["tempmail.com", "throwaway.com", "fake.com"];
      const domain = email.split("@")[1];
      if (domain && disposableDomains.includes(domain)) {
        return { valid: false, error: "لا يمكن استخدام بريد مؤقت" };
      }

      return { valid: true };
    },
    []
  );

  return { validateName, validateEmail };
};

export default function SignUp() {
  const [, setLocation] = useLocation();
  const { validateName, validateEmail } = useValidation();
  
  const [formData, setFormData] = useState<SignUpForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    agreeToTerms: false,
    profileImage: "",
    governorate: "",
    district: "",
    location: undefined
  });
  
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");
  const [generalSuccess, setGeneralSuccess] = useState("");
  const [passwordStrength, setPasswordStrength] = useState<keyof typeof PASSWORD_STRENGTH_LEVELS>("weak");
  const [passwordSuggestions, setPasswordSuggestions] = useState<string[]>([]);
  const [isEmailAvailable, setIsEmailAvailable] = useState<boolean | null>(null);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);
  const [districts, setDistricts] = useState<string[]>([]);
  
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load security state from localStorage
  useEffect(() => {
    const savedAttempts = localStorage.getItem('signup_attempts');
    const savedLockout = localStorage.getItem('signup_lockout_until');
    
    if (savedAttempts) setAttempts(Number(savedAttempts));
    if (savedLockout) setLockoutUntil(Number(savedLockout));
  }, []);

  // Check if account is locked
  const isLockedOut = lockoutUntil && Date.now() < lockoutUntil;

  // Update districts when governorate changes
  useEffect(() => {
    if (formData.governorate && YEMEN_GOVERNORATES[formData.governorate]) {
      setDistricts(YEMEN_GOVERNORATES[formData.governorate]);
      setFormData(prev => ({ ...prev, district: "" }));
    } else {
      setDistricts([]);
    }
  }, [formData.governorate]);

  const validatePassword = useCallback((password: string): { 
    valid: boolean; 
    error?: string;
    strength: keyof typeof PASSWORD_STRENGTH_LEVELS;
    suggestions: string[];
  } => {
    const suggestions: string[] = [];
    let score = 0;

    if (!password) {
      return { valid: false, error: "كلمة المرور مطلوبة", strength: "weak", suggestions };
    }

    // Length check
    if (password.length >= SECURITY_CONFIG.passwordMinLength) {
      score += 1;
    } else {
      suggestions.push(`أضف ${SECURITY_CONFIG.passwordMinLength - password.length} أحرف على الأقل`);
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      suggestions.push("أضف أحرف صغيرة");
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      suggestions.push("أضف أحرف كبيرة");
    }

    // Numbers check
    if (/\d/.test(password)) {
      score += 1;
    } else {
      suggestions.push("أضف أرقام");
    }

    // Special characters check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      score += 1;
    } else {
      suggestions.push("أضف رموز خاصة (!@#$...)");
    }

    // Common passwords check
    const commonPasswords = ['123456', 'password', '12345678', 'qwerty', '123456789'];
    if (commonPasswords.includes(password.toLowerCase())) {
      return { 
        valid: false, 
        error: "كلمة المرور ضعيفة جداً ويتم استخدامها بشكل شائع", 
        strength: "weak", 
        suggestions: ["اختر كلمة مرور أكثر تعقيداً"] 
      };
    }

    // Determine strength
    let strength: keyof typeof PASSWORD_STRENGTH_LEVELS = "weak";
    if (score >= 5 && password.length >= 12) {
      strength = "veryStrong";
    } else if (score >= 4) {
      strength = "strong";
    } else if (score >= 3) {
      strength = "medium";
    }

    const valid = score >= 3 && password.length >= SECURITY_CONFIG.passwordMinLength;

    return {
      valid,
      error: valid ? undefined : "كلمة المرور ضعيفة",
      strength,
      suggestions: valid ? [] : suggestions
    };
  }, []);

  const validateConfirmPassword = useCallback((password: string, confirmPassword: string): { valid: boolean; error?: string } => {
    if (!confirmPassword) {
      return { valid: false, error: "تأكيد كلمة المرور مطلوب" };
    }
    
    if (password !== confirmPassword) {
      return { valid: false, error: "كلمات المرور غير متطابقة" };
    }
    
    return { valid: true };
  }, []);

  const validatePhone = useCallback((phone: string): { valid: boolean; error?: string } => {
    if (!phone) return { valid: true };
    
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
      return { valid: false, error: "رقم الهاتف غير صالح" };
    }
    
    return { valid: true };
  }, []);

  const validateImage = useCallback((file: File): { valid: boolean; error?: string } => {
    if (!file) return { valid: true };
    
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: "نوع الملف غير مدعوم. يرجى استخدام صورة (JPEG, PNG, GIF)" };
    }
    
    if (file.size > SECURITY_CONFIG.maxImageSize) {
      return { valid: false, error: "حجم الصورة كبير جداً. الحد الأقصى 5MB" };
    }
    
    return { valid: true };
  }, []);

  const validateLocation = useCallback((governorate: string, district: string): { valid: boolean; error?: string } => {
    if (!governorate) {
      return { valid: false, error: "المحافظة مطلوبة" };
    }
    
    if (!district) {
      return { valid: false, error: "المديرية مطلوبة" };
    }
    
    return { valid: true };
  }, []);

  // Simulate email availability check
  const checkEmailAvailability = useCallback(
    debounce(async (email: string) => {
      if (!email || !validateEmail(email).valid) {
        setIsEmailAvailable(null);
        return;
      }

      setIsCheckingEmail(true);
      
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const unavailableEmails = ['test@example.com', 'admin@example.com', 'user@example.com'];
        const available = !unavailableEmails.includes(email.toLowerCase());
        
        setIsEmailAvailable(available);
      } catch (error) {
        setIsEmailAvailable(null);
      } finally {
        setIsCheckingEmail(false);
      }
    }, 1000),
    [validateEmail]
  );

  // Get user's current location
  const getCurrentLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setGeneralError("المتصفح لا يدعم خدمة الموقع الجغرافي");
      return;
    }

    setIsGettingLocation(true);
    setGeneralError("");

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        });
      });

      const { latitude, longitude } = position.coords;
      setFormData(prev => ({
        ...prev,
        location: { lat: latitude, lng: longitude }
      }));

      setGeneralSuccess("تم تحديد موقعك الجغرافي بنجاح");
    } catch (error) {
      console.error('Error getting location:', error);
      setGeneralError("فشل في تحديد الموقع الجغرافي. يرجى اختيار المحافظة يدوياً");
    } finally {
      setIsGettingLocation(false);
    }
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = {};

    // Name validation
    const nameValidation = validateName(formData.name);
    if (!nameValidation.valid) {
      newErrors.name = nameValidation.error;
    }

    // Email validation
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      newErrors.email = emailValidation.error;
    } else if (isEmailAvailable === false) {
      newErrors.email = "البريد الإلكتروني مسجل مسبقاً";
    }

    // Password validation
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.valid) {
      newErrors.password = passwordValidation.error;
    }

    // Confirm password validation
    const confirmPasswordValidation = validateConfirmPassword(formData.password, formData.confirmPassword);
    if (!confirmPasswordValidation.valid) {
      newErrors.confirmPassword = confirmPasswordValidation.error;
    }

    // Phone validation
    const phoneValidation = validatePhone(formData.phone || '');
    if (!phoneValidation.valid) {
      newErrors.phone = phoneValidation.error;
    }

    // Location validation
    const locationValidation = validateLocation(formData.governorate, formData.district);
    if (!locationValidation.valid) {
      newErrors.governorate = locationValidation.error;
    }

    // Terms agreement
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "يجب الموافقة على الشروط والأحكام";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateName, validateEmail, validatePassword, validateConfirmPassword, validatePhone, validateLocation, isEmailAvailable]);

  // Handle input changes
  const handleInputChange = useCallback((field: keyof SignUpForm, value: string | boolean) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      if (field === 'email' && typeof value === 'string') {
        checkEmailAvailability(value);
      }
      
      if (field === 'password' && typeof value === 'string') {
        const validation = validatePassword(value);
        setPasswordStrength(validation.strength);
        setPasswordSuggestions(validation.suggestions);
      }
      
      return newData;
    });
    
    if (errors[field as keyof ValidationErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    if (generalError) {
      setGeneralError("");
    }
  }, [errors, generalError, checkEmailAvailability, validatePassword]);

  // Handle image upload
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImage(file);
    if (!validation.valid) {
      setErrors(prev => ({ ...prev, profileImage: validation.error }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFormData(prev => ({
          ...prev,
          profileImage: event.target?.result as string
        }));
      }
    };
    reader.readAsDataURL(file);
    
    setErrors(prev => ({ ...prev, profileImage: undefined }));
  }, [validateImage]);

  // Trigger file input click
  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  // Remove profile image
  const removeProfileImage = useCallback(() => {
    setFormData(prev => ({ ...prev, profileImage: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  // Form submission with enhanced security
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError("");
    setGeneralSuccess("");

    if (isLockedOut) {
      const remainingTime = Math.ceil(((lockoutUntil || 0) - Date.now()) / 1000 / 60);
      setGeneralError(`تم تعليق التسجيل مؤقتاً. يرجى المحاولة بعد ${remainingTime} دقيقة`);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

      const shouldFail = attempts >= 2;
      
      if (shouldFail) {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        localStorage.setItem('signup_attempts', newAttempts.toString());

        if (newAttempts >= SECURITY_CONFIG.maxAttempts) {
          const lockoutTime = Date.now() + SECURITY_CONFIG.lockoutTime;
          setLockoutUntil(lockoutTime);
          localStorage.setItem('signup_lockout_until', lockoutTime.toString());
          throw new Error("تم تجاوز عدد محاولات التسجيل المسموح بها. تم تعليق التسجيل مؤقتاً");
        }

        throw new Error("فشل في إنشاء الحساب. يرجى المحاولة مرة أخرى");
      }

      setAttempts(0);
      localStorage.removeItem('signup_attempts');
      localStorage.removeItem('signup_lockout_until');

      setGeneralSuccess("تم إنشاء الحساب بنجاح! جاري تحويلك...");
      
      setTimeout(() => {
        setLocation("/dashboard");
      }, 2000);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "فشل إنشاء الحساب";
      setGeneralError(errorMessage);
      
      if (errorMessage.includes("بريد")) {
        emailRef.current?.focus();
      } else if (errorMessage.includes("مرور")) {
        passwordRef.current?.focus();
      } else if (errorMessage.includes("اسم")) {
        nameRef.current?.focus();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    if (isLockedOut) {
      setGeneralError("التسجيل غير مسموح حالياً due to security restrictions");
      return;
    }

    setIsLoading(true);
    setGeneralError("");

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setAttempts(0);
      localStorage.removeItem('signup_attempts');
      localStorage.removeItem('signup_lockout_until');

      setLocation("/dashboard");
    } catch (error) {
      setGeneralError("فشل التسجيل عبر جوجل. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  // Keyboard shortcuts and accessibility
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        const form = document.querySelector('form');
        form?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
      
      if (e.key === 'Escape') {
        setFormData({ 
          name: "", 
          email: "", 
          password: "", 
          confirmPassword: "", 
          phone: "",
          agreeToTerms: false,
          profileImage: "",
          governorate: "",
          district: ""
        });
        setErrors({});
        setGeneralError("");
        setGeneralSuccess("");
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(prev => !prev);
  };

  const getPasswordStrengthIndicator = () => {
    const level = PASSWORD_STRENGTH_LEVELS[passwordStrength];
    
    return (
      <div className="mt-3 space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>قوة كلمة المرور:</span>
          <span className={`font-semibold ${level.color}`}>{level.text}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${level.bg}`}
            style={{ 
              width: passwordStrength === 'weak' ? '25%' : 
                     passwordStrength === 'medium' ? '50%' : 
                     passwordStrength === 'strong' ? '75%' : '100%' 
            }}
          />
        </div>
        
        {passwordSuggestions.length > 0 && (
          <div className="text-xs text-slate-600 space-y-1">
            <p className="font-medium">مقترحات لتحسين كلمة المرور:</p>
            <ul className="list-disc list-inside space-y-1">
              {passwordSuggestions.map((suggestion, index) => (
                <li key={index} className="text-red-500">{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const getEmailStatus = () => {
    if (!formData.email) return null;
    
    if (isCheckingEmail) {
      return (
        <div className="flex items-center gap-1 mt-1 text-amber-600 text-xs">
          <Loader2 className="w-3 h-3 animate-spin" />
          جاري التحقق من البريد الإلكتروني...
        </div>
      );
    }
    
    if (isEmailAvailable === false) {
      return (
        <div className="flex items-center gap-1 mt-1 text-red-600 text-xs">
          <AlertTriangle className="w-3 h-3" />
          البريد الإلكتروني مسجل مسبقاً
        </div>
      );
    }
    
    if (isEmailAvailable === true) {
      return (
        <div className="flex items-center gap-1 mt-1 text-green-600 text-xs">
          <CheckCircle className="w-3 h-3" />
          البريد الإلكتروني متاح
        </div>
      );
    }
    
    return null;
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center py-12 px-4"
      role="main"
      aria-label="صفحة إنشاء حساب جديد"
    >
      <Card className="w-full max-w-2xl p-8 shadow-2xl border-0">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-amber-700" />
            <h1 className="text-3xl font-bold text-slate-900">إنشاء حساب آمن</h1>
          </div>
          <p className="text-slate-600">انضم إلى آلاف المستخدمين الموثوقين</p>
        </div>

        {isLockedOut && (
          <div 
            className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3"
            role="alert"
            aria-live="assertive"
          >
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <div>
              <p className="text-red-700 font-semibold">التسجيل موقوف مؤقتاً</p>
              <p className="text-red-600 text-sm">
                لأسباب أمنية، تم تعليق التسجيل. يرجى المحاولة بعد {Math.ceil(((lockoutUntil || 0) - Date.now()) / 1000 / 60)} دقيقة
              </p>
            </div>
          </div>
        )}

        {generalError && (
          <div 
            className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2"
            role="alert"
            aria-live="polite"
          >
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{generalError}</span>
          </div>
        )}

        {generalSuccess && (
          <div 
            className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm flex items-center gap-2"
            role="alert"
            aria-live="polite"
          >
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>{generalSuccess}</span>
          </div>
        )}

        <form 
          onSubmit={handleSignUp} 
          className="space-y-6 mb-6"
          noValidate
        >
          {/* Profile Image Section */}
          <div className="text-center">
            <label className="block text-sm font-semibold mb-4 text-slate-700">
              صورة الحساب
            </label>
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                {formData.profileImage ? (
                  <div className="relative">
                    <img 
                      src={formData.profileImage} 
                      alt="صورة الحساب" 
                      className="w-32 h-32 rounded-full object-cover border-4 border-amber-200 shadow-lg"
                    />
                    <button
                      type="button"
                      onClick={removeProfileImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      aria-label="إزالة الصورة"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-slate-100 border-4 border-dashed border-amber-300 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-slate-400" />
                  </div>
                )}
              </div>
              
              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={triggerFileInput}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  اختر صورة
                </Button>
                
                <Button
                  type="button"
                  onClick={getCurrentLocation}
                  variant="outline"
                  disabled={isGettingLocation}
                  className="flex items-center gap-2"
                >
                  {isGettingLocation ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <MapPin className="w-4 h-4" />
                  )}
                  تحديد الموقع
                </Button>
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                aria-describedby={errors.profileImage ? "image-error" : undefined}
              />
              
              <p className="text-xs text-slate-500">
                الصور المسموحة: JPEG, PNG, GIF - الحد الأقصى 5MB
              </p>
              
              {errors.profileImage && (
                <p className="text-sm text-red-600 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  {errors.profileImage}
                </p>
              )}
              
              {formData.location && (
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  تم تحديد موقعك الجغرافي
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">المعلومات الشخصية</h3>
              
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-slate-700">
                  الاسم الكامل *
                </label>
                <div className="relative">
                  <input
                    ref={nameRef}
                    id="name"
                    type="text"
                    name="name"
                    placeholder="أحمد محمد"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.name 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                    autoComplete="name"
                    required
                  />
                  <User className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
                </div>
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-700">
                  البريد الإلكتروني *
                </label>
                <div className="relative">
                  <input
                    ref={emailRef}
                    id="email"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.email 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                    required
                  />
                  <Mail className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
                {getEmailStatus()}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2 text-slate-700">
                  رقم الهاتف (اختياري)
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+966 5X XXX XXXX"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    errors.phone 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-slate-300 focus:ring-amber-700'
                  }`}
                  disabled={isLoading || isLockedOut}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Location & Password */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">الموقع وكلمة المرور</h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="governorate" className="block text-sm font-semibold mb-2 text-slate-700">
                    المحافظة *
                  </label>
                  <select
                    id="governorate"
                    value={formData.governorate}
                    onChange={(e) => handleInputChange('governorate', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.governorate 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut}
                  >
                    <option value="">اختر المحافظة</option>
                    {Object.keys(YEMEN_GOVERNORATES).map((gov) => (
                      <option key={gov} value={gov}>{gov}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="district" className="block text-sm font-semibold mb-2 text-slate-700">
                    المديرية *
                  </label>
                  <select
                    id="district"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.governorate 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut || !formData.governorate}
                  >
                    <option value="">اختر المديرية</option>
                    {districts.map((district) => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </div>
              </div>
              {errors.governorate && (
                <p className="text-sm text-red-600 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  {errors.governorate}
                </p>
              )}

              <div>
                <label htmlFor="password" className="block text-sm font-semibold mb-2 text-slate-700">
                  كلمة المرور *
                </label>
                <div className="relative">
                  <input
                    ref={passwordRef}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.password 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut}
                    required
                  />
                  <Lock className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute left-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                    disabled={isLoading || isLockedOut}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {errors.password}
                  </p>
                )}
                {getPasswordStrengthIndicator()}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold mb-2 text-slate-700">
                  تأكيد كلمة المرور *
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                      errors.confirmPassword 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-slate-300 focus:ring-amber-700'
                    }`}
                    disabled={isLoading || isLockedOut}
                    required
                  />
                  <Lock className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
                  <button
                    type="button"
                    onClick={toggleConfirmPasswordVisibility}
                    className="absolute left-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                    disabled={isLoading || isLockedOut}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Terms Agreement */}
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
            <input
              id="agreeToTerms"
              type="checkbox"
              checked={formData.agreeToTerms}
              onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
              className="mt-1 w-4 h-4 text-amber-700 bg-white border-gray-300 rounded focus:ring-amber-700 focus:ring-2"
              disabled={isLoading || isLockedOut}
              required
            />
            <label htmlFor="agreeToTerms" className="text-sm text-slate-700">
              أوافق على{" "}
              <Link href="/terms">
                <a className="text-amber-700 hover:text-amber-800 font-semibold">الشروط والأحكام</a>
              </Link>{" "}
              و{" "}
              <Link href="/privacy">
                <a className="text-amber-700 hover:text-amber-800 font-semibold">سياسة الخصوصية</a>
              </Link>
            </label>
          </div>
          {errors.agreeToTerms && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {errors.agreeToTerms}
            </p>
          )}

          <Button 
            type="submit" 
            className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg"
            disabled={isLoading || isLockedOut}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin ml-2" />
                جاري إنشاء الحساب...
              </>
            ) : (
              "إنشاء حساب آمن"
            )}
          </Button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-slate-500">أو سجل عبر</span>
          </div>
        </div>

        <Button
          onClick={handleGoogleSignUp}
          className="w-full flex items-center justify-center gap-3 py-3 bg-white text-slate-700 border-2 border-slate-300 hover:bg-slate-50 transition-colors disabled:opacity-50 font-semibold text-lg"
          disabled={isLoading || isLockedOut}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Chrome className="w-6 h-6" />
              <span>التسجيل الآمن عبر جوجل</span>
            </>
          )}
        </Button>

        <div className="mt-8 text-center space-y-3">
          <p className="text-slate-600">
            لديك حساب بالفعل؟{" "}
            <Link href="/login">
              <a className="text-amber-700 hover:text-amber-800 font-semibold transition-colors text-lg">
                تسجيل الدخول
              </a>
            </Link>
          </p>
          
          <div className="flex justify-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              تشفير متقدم
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              تحديد الموقع
            </span>
            <span className="flex items-center gap-1">
              <Camera className="w-4 h-4" />
              صورة شخصية
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}