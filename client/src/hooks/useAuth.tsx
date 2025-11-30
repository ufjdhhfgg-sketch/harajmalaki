import { useState, useEffect, createContext, useContext } from 'react';

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // تحميل بيانات المستخدم من localStorage عند التحميل
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // محاكاة الاتصال بالخادم
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // بيانات تجريبية - في التطبيق الحقيقي ستأتي من API
      if (email === "admin@example.com" && password === "admin123") {
        const adminUser: User = {
          id: 1,
          email: "admin@example.com",
          name: "مدير النظام",
          role: "admin"
        };
        setUser(adminUser);
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        return true;
      } else if (email === "user@example.com" && password === "user123") {
        const normalUser: User = {
          id: 2,
          email: "user@example.com",
          name: "مستخدم عادي",
          role: "user"
        };
        setUser(normalUser);
        localStorage.setItem('currentUser', JSON.stringify(normalUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}