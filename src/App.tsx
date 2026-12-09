import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { TabNav } from './components/NavBar/TabNav';
import { PhoneFrame } from './layout/PhoneFrame';
import { ProductListScreen } from './pages/Browse/ProductListScreen';
import { SearchScreen } from './pages/Browse/SearchScreen';
import { HOME_EXPANDED_PATH, HOME_PATH, HomeScreen } from './pages/Home/HomeScreen';
import { ChatListScreen } from './pages/Tabs/ChatListScreen';
import { MyScreen } from './pages/Tabs/MyScreen';
import { RequestScreen } from './pages/Tabs/RequestScreen';
import { FlowProvider } from './data/flows';
import { BuyDoneScreen, BuyScreen } from './pages/Deal/BuyScreens';
import { ChatRoomScreen } from './pages/Deal/ChatRoomScreen';
import { DealChatScreen } from './pages/Deal/DealChatScreen';
import { ReviewScreen } from './pages/Deal/ReviewScreen';
import { ProductDetailScreen } from './pages/Deal/ProductDetailScreen';
import { SellDoneScreen, SellPriceScreen, SellWriteScreen } from './pages/Sell/SellScreens';
import { RentalDoneScreen, RentalListScreen, RentalPeriodScreen } from './pages/Rental/RentalScreens';
import { RentalChatScreen, ReturnDoneScreen, UrgentDetailScreen } from './pages/Urgent/UrgentScreens';
import { VerifyDoneScreen, VerifyMailScreen, VerifySchoolScreen } from './pages/Verify/VerifyScreens';

/** 라우팅: 해시 주소 (04 계획 D3). 화면 지도는 docs/ai-workflow/reports/17-화면-연결.md */
export function App() {
  return (
    <HashRouter>
      <FlowProvider>
      <PhoneFrame>
        <Routes>
          {/* 탭 화면 (하단바) */}
          <Route path={HOME_PATH} element={<HomeScreen />} />
          <Route path={HOME_EXPANDED_PATH} element={<HomeScreen />} />
          <Route path="/request" element={<RequestScreen />} />
          <Route path="/chat" element={<ChatListScreen />} />
          <Route path="/my" element={<MyScreen />} />
          {/* 둘러보기 */}
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/products" element={<ProductListScreen />} />
          {/* 판매하기 */}
          <Route path="/sell" element={<SellWriteScreen />} />
          <Route path="/sell/price" element={<SellPriceScreen />} />
          <Route path="/sell/done" element={<SellDoneScreen />} />
          {/* 구매 */}
          <Route path="/item/:id" element={<ProductDetailScreen />} />
          <Route path="/chat/room" element={<ChatRoomScreen mode="propose" />} />
          <Route path="/chat/room/confirmed" element={<ChatRoomScreen mode="review" />} />
          <Route path="/buy" element={<BuyScreen />} />
          <Route path="/buy/done" element={<BuyDoneScreen />} />
          <Route path="/chat/room/paid" element={<DealChatScreen />} />
          <Route path="/chat/room/done" element={<DealChatScreen done />} />
          <Route path="/review" element={<ReviewScreen />} />
          {/* 급구 */}
          <Route path="/urgent/:id" element={<UrgentDetailScreen />} />
          <Route path="/urgent/:id/chat" element={<RentalChatScreen />} />
          <Route path="/urgent/:id/done" element={<ReturnDoneScreen />} />
          {/* 대여소 */}
          <Route path="/rental" element={<RentalListScreen />} />
          <Route path="/rental/period" element={<RentalPeriodScreen />} />
          <Route path="/rental/done" element={<RentalDoneScreen />} />
          {/* 학교 인증 */}
          <Route path="/verify" element={<VerifySchoolScreen />} />
          <Route path="/verify/mail" element={<VerifyMailScreen />} />
          <Route path="/verify/done" element={<VerifyDoneScreen />} />
          <Route path="*" element={<Navigate to={HOME_PATH} replace />} />
        </Routes>
        <TabNav />
      </PhoneFrame>
      </FlowProvider>
    </HashRouter>
  );
}
