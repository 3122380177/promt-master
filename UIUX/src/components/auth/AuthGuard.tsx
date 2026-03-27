import { ReactNode } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardBody } from '../ds/Card';
import { Container } from '../ds/Container';
import { VStack } from '../ds/Stack';
import { Button } from '../ui/button';
import { LoadingSpinner } from '../ds/LoadingSpinner';
import { Lock } from 'lucide-react';

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
  onShowLogin?: () => void;
}

/**
 * AuthGuard component - Protects routes that require authentication
 * 
 * @example
 * <AuthGuard onShowLogin={showLoginModal}>
 *   <ProtectedContent />
 * </AuthGuard>
 */
export function AuthGuard({ children, fallback, onShowLogin }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
        <Container size="sm" padding="none">
          <Card variant="elevated" padding="lg">
            <CardBody>
              <VStack spacing="lg" align="center" className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Lock className="w-8 h-8 text-purple-600" />
                </div>
                
                <VStack spacing="sm" align="center">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Authentication Required
                  </h2>
                  <p className="text-gray-600">
                    You need to be signed in to access this page
                  </p>
                </VStack>

                <Button
                  onClick={onShowLogin}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  size="lg"
                >
                  Sign In
                </Button>
              </VStack>
            </CardBody>
          </Card>
        </Container>
      </div>
    );
  }

  return <>{children}</>;
}
