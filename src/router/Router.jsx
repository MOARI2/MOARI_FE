import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// 첫 화면(로그인·홈)은 바로 불러온다.
import HomePage from "../pages/Home/HomePage";
import LoginPage from "../pages/Auth/LoginPage";

// 나머지 페이지는 해당 주소로 처음 이동할 때 불러온다.
// 모든 페이지를 한 파일(681KB)에 담던 것을 페이지별 파일로 나눠 첫 로딩을 줄이기 위함.

const AccountSettingsPage = lazy(() => import("../pages/AccountSettings/AccountSettingsPage"));
const FavoritesPage = lazy(() => import("../pages/Favorites/FavoritesPage"));
const MyPage = lazy(() => import("../pages/MyPage/MyPage"));
const MyReviewsPage = lazy(() => import("../pages/MyReviews/MyReviewsPage"));
const SearchPage = lazy(() => import("../pages/Search/SearchPage"));

const RecommendationsPage = lazy(() => import("../pages/Recommendations/RecommendationsPage"));

const ComparisonPage = lazy(() => import("../pages/Recommendations/ComparisonPage"));

const HistoryPage = lazy(() => import("../pages/Club/History/HistoryPage"));
const ClubDetailPage = lazy(() => import("../pages/Club/ClubDetail/ClubDetailPage"));
const ClubRegisterPage = lazy(() => import("../pages/Club/ClubManage/ClubRegisterPage"));
const ClubRegisterPreviewPage = lazy(() => import("../pages/Club/ClubManage/ClubRegisterPreviewPage"));
const ClubUpdatePage = lazy(() => import("../pages/Club/ClubManage/ClubUpdatePage"));
const ClubUpdatePreviewPage = lazy(() => import("../pages/Club/ClubManage/ClubUpdatePreviewPage.jsx"));

const SignupPage = lazy(() => import("../pages/Auth/SignupPage"));
const FindAccountPage = lazy(() => import("../pages/Auth/FindAccountPage"));

const InterviewReviewPage = lazy(() => import("../pages/Interview/InterviewReviewPage"));

const AiInterviewSetupPage = lazy(() => import("../pages/AiInterview/AiInterviewSetupPage"));
const AiInterviewSessionPage = lazy(() => import("../pages/AiInterview/AiInterviewSessionPage"));
const AiInterviewCompletePage = lazy(() => import("../pages/AiInterview/AiInterviewCompletePage"));
const AiInterviewResultPage = lazy(() => import("../pages/AiInterview/AiInterviewResultPage"));
const AiInterviewFeedbackPage = lazy(() => import("../pages/AiInterview/AiInterviewFeedbackPage"));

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