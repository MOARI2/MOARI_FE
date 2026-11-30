import { Component } from 'react';
import { RELOAD_KEY } from '../../../router/lazyPage';
import './ErrorBoundary.css';

// 페이지를 그리다 에러가 나면 흰 화면 대신 안내 문구와 새로고침 버튼을 보여준다.
// 주로 재배포 후 새로고침을 한 번 했는데도 페이지 파일을 못 불러온 경우를 위한 것.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('화면을 그리는 중 오류가 발생했습니다.', error, info.componentStack);
  }

  handleReload = () => {
    // 직접 새로고침하면 자동 새로고침 기회를 다시 준다.
    try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* 저장소 사용 불가 시 무시 */ }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="error-fallback" role="alert">
        <p className="error-fallback-title">페이지를 불러오지 못했습니다.</p>
        <p className="error-fallback-text">새 버전이 배포되었거나 네트워크가 불안정할 수 있어요.</p>
        <button type="button" className="error-fallback-button" onClick={this.handleReload}>
          새로고침
        </button>
      </div>
    );
  }
}
