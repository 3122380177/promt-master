import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { HomePage } from './components/HomePage';
import { PromptDetailPage } from './components/PromptDetailPage';
import { CreatePromptPage } from './components/CreatePromptPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { OnboardingPage } from './pages/auth/OnboardingPage';
import { AuthModal } from './components/auth/AuthModal';

type Page = 'home' | 'detail' | 'create' | 'remix' | 'login' | 'signup' | 'onboarding';

export default function App() {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [remixSourceId, setRemixSourceId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  // Check if new user needs onboarding
  useEffect(() => {
    if (isAuthenticated && user) {
      const hasCompletedOnboarding = 
        user.interests.topics.length > 0 || user.interests.models.length > 0;
      
      if (!hasCompletedOnboarding) {
        setNeedsOnboarding(true);
        setCurrentPage('onboarding');
      } else {
        setNeedsOnboarding(false);
      }
    }
  }, [isAuthenticated, user]);

  const navigateToHome = () => {
    setCurrentPage('home');
    setSelectedPromptId(null);
    setRemixSourceId(null);
  };

  const navigateToDetail = (promptId: string) => {
    setSelectedPromptId(promptId);
    setCurrentPage('detail');
  };

  const navigateToCreate = () => {
    // Require auth for creating prompts
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setCurrentPage('create');
    setRemixSourceId(null);
  };

  const navigateToRemix = (promptId: string) => {
    // Require auth for remixing
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setRemixSourceId(promptId);
    setCurrentPage('remix');
  };

  const navigateToLogin = () => {
    setCurrentPage('login');
  };

  const navigateToSignup = () => {
    setCurrentPage('signup');
  };

  const handleLoginSuccess = () => {
    // Will trigger onboarding check via useEffect
    navigateToHome();
  };

  const handleOnboardingComplete = () => {
    setNeedsOnboarding(false);
    navigateToHome();
  };

  // Show onboarding if needed
  if (needsOnboarding && currentPage === 'onboarding') {
    return <OnboardingPage onComplete={handleOnboardingComplete} />;
  }

  return (
    <>
      {currentPage === 'login' && (
        <LoginPage
          onNavigateToSignup={navigateToSignup}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {currentPage === 'signup' && (
        <SignUpPage
          onNavigateToLogin={navigateToLogin}
          onSignupSuccess={handleLoginSuccess}
        />
      )}
      {currentPage === 'home' && (
        <HomePage 
          onNavigateToDetail={navigateToDetail}
          onNavigateToCreate={navigateToCreate}
          onNavigateToRemix={navigateToRemix}
          onShowAuth={() => setShowAuthModal(true)}
        />
      )}
      {currentPage === 'detail' && selectedPromptId && (
        <PromptDetailPage
          promptId={selectedPromptId}
          onNavigateBack={navigateToHome}
          onNavigateToDetail={navigateToDetail}
          onNavigateToRemix={navigateToRemix}
        />
      )}
      {(currentPage === 'create' || currentPage === 'remix') && (
        <CreatePromptPage
          remixSourceId={remixSourceId}
          onNavigateBack={navigateToHome}
        />
      )}

      {/* Auth Modal for quick login/signup */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          // Refresh to check onboarding
        }}
      />
    </>
  );
}