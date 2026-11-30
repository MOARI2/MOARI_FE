import { Component } from 'react';
import { useLocation } from 'react-router-dom';
import { RELOAD_KEY } from '../../../router/lazyPage';
import './ErrorBoundary.css';

// 페이지 파일(청크)을 받아오지 못했을 때 브라우저별로 나오는 에러 문구
const CHUNK_ERROR_PATTERN =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS/i;

function isChunkLoadError(error) {
  return CHUNK_ERROR_PATTERN.test(error?.message ?? '');
}

// 페이지를 그리다 에러가 나면 흰 화면 대신 안내 문구와 새로고침 버튼을 보여준다.
// 재배포 후 페이지 파일을 못 불러온 경우와 일반 코드 에러는 문구를 다르게 보여준다.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('화면을 그리는 중 오류가 발생했습니다.', error, info.componentStack);
  }

  componentDidUpdate(prevProps) {
    // 다른 페이지로 이동하면 에러 화면을 닫고 새 페이지를 다시 그린다.
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  handleReload = () => {
    // 직접 새로고침하면 자동 새로고침 기회를 다시 준다.
    try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* 저장소 사용 불가 시 무시 */ }
    window.location.reload();
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const chunkError = isChunkLoadError(error);

    return (
      <div className="error-fallback" role="alert">
        <p className="error-fallback-title">
          {chunkError ? '페이지를 불러오지 못했습니다.' : '화면을 표시하는 중 문제가 발생했습니다.'}
        </p>
        <p className="error-fallback-text">
          {chunkError
            ? '새 버전이 배포되었거나 네트워크가 불안정할 수 있어요.'
            : '잠시 후 다시 시도해 주세요. 문제가 계속되면 알려 주세요.'}
        </p>
        <button type="button" className="error-fallback-button" onClick={this.handleReload}>
          새로고침
        </button>
      </div>
    );
  }
}

// 주소가 바뀌면 에러 상태를 초기화하도록 현재 경로를 넘겨준다.
export default function PageErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}
