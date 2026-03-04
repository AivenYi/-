import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './ui/button';
import { RefreshCw, Trash2 } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-4 text-center">
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl max-w-md w-full border border-red-100">
            <h1 className="text-2xl font-bold text-red-500 mb-4">哎呀，出错了</h1>
            <p className="text-neutral-600 mb-6">
              应用程序遇到了一些问题。可能是由于数据冲突或临时故障引起的。
            </p>
            <div className="bg-red-50 p-4 rounded-xl text-left mb-6 overflow-auto max-h-40">
              <code className="text-xs text-red-600 font-mono">
                {this.state.error?.message}
              </code>
            </div>
            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => window.location.reload()}
                className="w-full bg-gold hover:bg-gold-dark text-white rounded-xl"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                刷新页面
              </Button>
              <Button 
                variant="outline"
                onClick={this.handleReset}
                className="w-full border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-xl"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                重置数据并刷新
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
