import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";


const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
}

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
<Route path="/shop" element={
    <ProtectedRoute>
      <ShopPage />
    </ProtectedRoute>
  }
/>          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/login" element={<LoginPage />} />

        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <CartProvider>
      <div className="bg-void min-h-screen">
        <ScrollProgress />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}