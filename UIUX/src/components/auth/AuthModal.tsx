import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { VStack, HStack } from '../ds/Stack';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert } from '../ds/Alert';
import { Divider } from '../ds/Divider';
import { LoadingSpinner } from '../ds/LoadingSpinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Sparkles, Mail, Lock, User, Github } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'signup';
  onSuccess?: () => void;
}

/**
 * AuthModal - Quick login/signup modal overlay
 * 
 * @example
 * const [showAuth, setShowAuth] = useState(false);
 * 
 * <AuthModal 
 *   isOpen={showAuth} 
 *   onClose={() => setShowAuth(false)}
 *   defaultTab="login"
 * />
 */
export function AuthModal({ isOpen, onClose, defaultTab = 'login', onSuccess }: AuthModalProps) {
  const { login, signup } = useAuth();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Login form
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // Signup form
  const [signupData, setSignupData] = useState({
    username: '',
    email: '',
    password: '',
    acceptTerms: false,
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await login(loginData.email, loginData.password);

    if (result.success) {
      onClose();
      onSuccess?.();
    } else {
      setError(result.error || 'Login failed');
    }

    setIsSubmitting(false);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!signupData.acceptTerms) {
      setError('You must accept the Terms of Service');
      return;
    }

    setIsSubmitting(true);

    const result = await signup(signupData.email, signupData.password, signupData.username);

    if (result.success) {
      onClose();
      onSuccess?.();
    } else {
      setError(result.error || 'Signup failed');
    }

    setIsSubmitting(false);
  };

  const resetForms = () => {
    setLoginData({ email: '', password: '' });
    setSignupData({ username: '', email: '', password: '', acceptTerms: false });
    setError('');
  };

  const handleClose = () => {
    resetForms();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            {activeTab === 'login' ? 'Welcome Back' : 'Create Account'}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'signup')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <form onSubmit={handleLogin}>
              <VStack spacing="md" align="stretch">
                {error && (
                  <Alert variant="error" title="Error">
                    {error}
                  </Alert>
                )}

                <VStack spacing="sm" align="stretch">
                  <Label htmlFor="login-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      className="pl-10"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </VStack>

                <VStack spacing="sm" align="stretch">
                  <Label htmlFor="login-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Enter password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="pl-10"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </VStack>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <HStack spacing="sm" align="center" justify="center">
                      <LoadingSpinner size="sm" />
                      <span>Signing in...</span>
                    </HStack>
                  ) : (
                    'Sign In'
                  )}
                </Button>

                <Divider label="OR" />

                <Button type="button" variant="outline" className="w-full" disabled={isSubmitting}>
                  <HStack spacing="sm" align="center" justify="center">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span>Google</span>
                  </HStack>
                </Button>
              </VStack>
            </form>
          </TabsContent>

          {/* Signup Tab */}
          <TabsContent value="signup">
            <form onSubmit={handleSignup}>
              <VStack spacing="md" align="stretch">
                {error && (
                  <Alert variant="error" title="Error">
                    {error}
                  </Alert>
                )}

                <VStack spacing="sm" align="stretch">
                  <Label htmlFor="signup-username">Username</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="signup-username"
                      type="text"
                      placeholder="yourname"
                      value={signupData.username}
                      onChange={(e) => setSignupData({ ...signupData, username: e.target.value })}
                      className="pl-10"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </VStack>

                <VStack spacing="sm" align="stretch">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="you@example.com"
                      value={signupData.email}
                      onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                      className="pl-10"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </VStack>

                <VStack spacing="sm" align="stretch">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="Min. 6 characters"
                      value={signupData.password}
                      onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                      className="pl-10"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </VStack>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={signupData.acceptTerms}
                    onCheckedChange={(checked) =>
                      setSignupData({ ...signupData, acceptTerms: checked === true })
                    }
                    disabled={isSubmitting}
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600 leading-tight">
                    I agree to the Terms of Service
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <HStack spacing="sm" align="center" justify="center">
                      <LoadingSpinner size="sm" />
                      <span>Creating account...</span>
                    </HStack>
                  ) : (
                    'Create Account'
                  )}
                </Button>

                <Divider label="OR" />

                <Button type="button" variant="outline" className="w-full" disabled={isSubmitting}>
                  <HStack spacing="sm" align="center" justify="center">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </HStack>
                </Button>
              </VStack>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
