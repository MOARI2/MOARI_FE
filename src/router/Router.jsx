import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// 첫 화면(로그인·홈)은 바로 불러온다.
import HomePage from "../pages/Home/HomePage";
import LoginPage from "../pages/Auth/LoginPage";

// 재배포 후에는 페이지 파일 이름이 바뀌어, 열어 둔 화면에서 이동하면 이전 파일을 못 찾는다.
// 이때 한 번만 새로고침해 새 파일을 받는다. (계속 실패하면 새로고침을 반복하지 않고 에러를 낸다)
const RELOAD_KEY = 'pageReloadedAfterChunkError';

function lazyPage(load) {
  return lazy(() =>
    load()
      .then((module) => {
        try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* 저장소 사용 불가 시 무시 */ }
        return module;
      })
      .catch((error) => {
        let reloaded = true;
        try {
          reloaded = sessionStorage.getItem(RELOAD_KEY) === '1';
          if (!reloaded) sessionStorage.setItem(RELOAD_KEY, '1');
        } catch { /* 저장소 사용 불가 시 새로고침하지 않음 */ }

        if (reloaded) throw error;
        window.location.reload();
        return new Promise(() => {});
      })
  );
}

// 나머지 페이지는 해당 주소로 처음 이동할 때 불러온다.
// 모든 페이지를 한 파일(681KB)에 담던 것을 페이지별 파일로 나눠 첫 로딩을 줄이기 위함.

const AccountSettingsPage = lazyPage(() => import("../pages/AccountSettings/AccountSettingsPage"));
const FavoritesPage = lazyPage(() => import("../pages/Favorites/FavoritesPage"));
const MyPage = lazyPage(() => import("../pages/MyPage/MyPage"));
const MyReviewsPage = lazyPage(() => import("../pages/MyReviews/MyReviewsPage"));
const SearchPage = lazyPage(() => import("../pages/Search/SearchPage"));

const RecommendationsPage = lazyPage(() => import("../pages/Recommendations/RecommendationsPage"));

const ComparisonPage = lazyPage(() => import("../pages/Recommendations/ComparisonPage"));

const HistoryPage = lazyPage(() => import("../pages/Club/History/HistoryPage"));
const ClubDetailPage = lazyPage(() => import("../pages/Club/ClubDetail/ClubDetailPage"));
const ClubRegisterPage = lazyPage(() => import("../pages/Club/ClubManage/ClubRegisterPage"));
const ClubRegisterPreviewPage = lazyPage(() => import("../pages/Club/ClubManage/ClubRegisterPreviewPage"));
const ClubUpdatePage = lazyPage(() => import("../pages/Club/ClubManage/ClubUpdatePage"));
const ClubUpdatePreviewPage = lazyPage(() => import("../pages/Club/ClubManage/ClubUpdatePreviewPage.jsx"));

const SignupPage = lazyPage(() => import("../pages/Auth/SignupPage"));
const FindAccountPage = lazyPage(() => import("../pages/Auth/FindAccountPage"));

const InterviewReviewPage = lazyPage(() => import("../pages/Interview/InterviewReviewPage"));

const AiInterviewSetupPage = lazyPage(() => import("../pages/AiInterview/AiInterviewSetupPage"));
const AiInterviewSessionPage = lazyPage(() => import("../pages/AiInterview/AiInterviewSessionPage"));
const AiInterviewCompletePage = lazyPage(() => import("../pages/AiInterview/AiInterviewCompletePage"));
const AiInterviewResultPage = lazyPage(() => import("../pages/AiInterview/AiInterviewResultPage"));
const AiInterviewFeedbackPage = lazyPage(() => import("../pages/AiInterview/AiInterviewFeedbackPage"));

export default function Router() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="page-loading">불러오는 중...</div>}>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/find-account" element={<FindAccountPage />} />

        <Route
          path="/mypage/account"
          element={
            <ProtectedRoute>
              <AccountSettingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mypage/favorites"
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mypage/reviews"
          element={
            <ProtectedRoute>
              <MyReviewsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mypage/recommendations"
          element={
            <ProtectedRoute>
              <RecommendationsPage />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/recommendations/compare"
          element={
            <ProtectedRoute>
              <ComparisonPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mypage"
          element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <SearchPage />
            </ProtectedRoute>
          }
        />

        {/* 동아리 관련 경로들 */}
        <Route
          path="/clubs/:clubId/history"
          element={
            <ProtectedRoute>
              <HistoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/club/:clubId"
          element={
            <ProtectedRoute>
              <ClubDetailPage />
            </ProtectedRoute>
          }
        />

        {/* 면접 후기 작성 */}
        <Route
          path="/club/:clubId/interview-review"
          element={
            <ProtectedRoute>
              <InterviewReviewPage />
            </ProtectedRoute>
          }
        />

        {/* AI 모의면접 관련 경로들 */}
        <Route
          path="/clubs/:clubId/ai-interview/setup"
          element={
            <ProtectedRoute>
              <AiInterviewSetupPage />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/ai-interview/:interviewId"
          element={
            <ProtectedRoute>
              <AiInterviewSessionPage />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/ai-interview/:interviewId/complete"
          element={
            <ProtectedRoute>
              <AiInterviewCompletePage />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/ai-interview/:interviewId/result"
          element={
            <ProtectedRoute>
              <AiInterviewResultPage />
            </ProtectedRoute>
          }
        />
 
        <Route
          path="/ai-interview/:interviewId/feedback"
          element={
            <ProtectedRoute>
              <AiInterviewFeedbackPage />
            </ProtectedRoute>
          }
        />

        {/* 등록 관련 경로 */}
        <Route
          path="/club/register"
          element={
            <ProtectedRoute>
              <ClubRegisterPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/club/register/preview"
          element={
            <ProtectedRoute>
              <ClubRegisterPreviewPage />
            </ProtectedRoute>
          }
        />

        {/* 수정 관련 경로 */}
        <Route
          path="/club/update/:clubId"
          element={
            <ProtectedRoute>
              <ClubUpdatePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/club/update/:clubId/preview"
          element={
            <ProtectedRoute>
              <ClubUpdatePreviewPage />
            </ProtectedRoute>
          }
        />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}