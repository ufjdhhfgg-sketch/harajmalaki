import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import Auctions from "./pages/Auctions";
import AuctionDetails from "./pages/AuctionDetails";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Offers from "./pages/Offers";
import OfferDetails from "./pages/OfferDetails";
import News from "./pages/News";
import NewsDetails from "./pages/NewsDetails";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminAuctions from "./pages/admin/AdminAuctions"; // تمت الإضافة هنا
import { useAuth } from "./hooks/useAuth";

// مكون للتحقق من الصلاحيات
function ProtectedRoute({ component: Component, requiredRole = 'user' }: { 
  component: React.ComponentType; 
  requiredRole?: 'user' | 'admin' 
}) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>جاري التحميل...</div>;
  }
  
  if (!user) {
    return <Login />;
  }
  
  if (requiredRole === 'admin' && user.role !== 'admin') {
    return <NotFound />;
  }
  
  return <Component />;
}

function Router() {
  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auctions" component={Auctions} />
        <Route path="/auction/:id" component={AuctionDetails} />
        <Route path="/products" component={Products} />
        <Route path="/product/:id" component={ProductDetails} />
        <Route path="/offers" component={Offers} />
        <Route path="/offer/:id" component={OfferDetails} />
        <Route path="/news" component={News} />
        <Route path="/news/:id" component={NewsDetails} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={SignUp} />
        <Route path="/cart" component={Cart} />
        <Route path="/checkout" component={Checkout} />
        
        {/* المسارات المحمية */}
        <Route path="/user/dashboard">
          <ProtectedRoute component={UserDashboard} requiredRole="user" />
        </Route>
        
        <Route path="/admin/dashboard">
          <ProtectedRoute component={AdminDashboard} requiredRole="admin" />
        </Route>

        {/* تمت إضافة مسار إدارة المزادات للمسؤول */}
        <Route path="/admin/auctions">
          <ProtectedRoute component={AdminAuctions} requiredRole="admin" />
        </Route>

        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;