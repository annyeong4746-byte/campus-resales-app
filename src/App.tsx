import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { PhoneFrame } from './layout/PhoneFrame';
import { HOME_EXPANDED_PATH, HOME_PATH, HomeScreen } from './pages/Home/HomeScreen';

/** 라우팅: 해시 주소 (04 계획 D3). #/ = 홈, #/home/expanded = 홈 펼침 */
export function App() {
  return (
    <HashRouter>
      <PhoneFrame>
        <Routes>
          {/* 같은 HomeScreen을 두 주소에서 써서 시트가 자연스럽게 올라가고 내려갑니다 */}
          <Route path={HOME_PATH} element={<HomeScreen />} />
          <Route path={HOME_EXPANDED_PATH} element={<HomeScreen />} />
          <Route path="*" element={<Navigate to={HOME_PATH} replace />} />
        </Routes>
      </PhoneFrame>
    </HashRouter>
  );
}
