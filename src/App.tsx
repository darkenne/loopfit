import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Toast } from './components/layout'
import AddressNew from './pages/AddressNew'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import KakaoPay from './pages/KakaoPay'
import OrderComplete from './pages/OrderComplete'
import Product from './pages/Product'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/** 상품이 바뀌면 옵션 선택 상태를 새로 시작해요 */
function ProductRoute() {
  const { id } = useParams()
  return <Product key={id} />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductRoute />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/checkout/address/new" element={<AddressNew />} />
        <Route path="/pay/kakao" element={<KakaoPay />} />
        <Route path="/order/complete" element={<OrderComplete />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  )
}
