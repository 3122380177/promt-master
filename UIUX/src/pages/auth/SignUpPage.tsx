import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardBody } from '../../components/ds/Card';
import { Container } from '../../components/ds/Container';
import { VStack, HStack } from '../../components/ds/Stack';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Alert } from '../../components/ds/Alert';
import { Divider } from '../../components/ds/Divider';
import { LoadingSpinner } from '../../components/ds/LoadingSpinner';
import { Sparkles, Mail, Lock, User, Check, Github } from 'lucide-react';
import { Checkbox } from '../../components/ui/checkbox';

interface SignUpPageProps {
  onNavigateToLogin: () => void;
  onSignupSuccess: () => void;
}

export function SignUpPage({ onNavigateToLogin, onSignupSuccess }: SignUpPageProps) {
  const { signup, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      return 'All fields are required';
    }

    if (formData.username.length < 3) {
      return 'Username must be at least 3 characters';
    }

    if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      return 'Username can only contain letters, numbers, and underscores';
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return 'Please enter a valid email address';
    }

    if (formData.password.length < 6) {
      return 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match';
    }

    if (!acceptTerms) {
      return 'You must accept the Terms of Service';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);

    const result = await signup(formData.email, formData.password, formData.username);

    if (result.success) {
      onSignupSuccess();
    } else {
      setError(result.error || 'Signup failed');
    }

    setIsSubmitting(false);
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const pwd = formData.password;
    if (!pwd) return { label: '', color: '' };
    
    if (pwd.length < 6) return { label: 'Too short', color: 'text-red-600' };
    if (pwd.length < 8) return { label: 'Weak', color: 'text-orange-600' };
    if (pwd.length < 12 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) {
      return { label: 'Good', color: 'text-yellow-600' };
    }
    if (pwd.length >= 12 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[!@#$%^&*]/.test(pwd)) {
      return { label: 'Strong', color: 'text-green-600' };
    }
    return { label: 'Medium', color: 'text-yellow-600' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-4">
      <Container size="sm" padding="none">
        <VStack spacing="lg" align="stretch">
          {/* Logo & Title */}
          <VStack spacing="md" align="center" className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
              <p className="text-gray-600">Join the community and start creating prompts</p>
            </div>
          </VStack>

          {/* Signup Card */}
          <Card variant="elevated" padding="lg">
            <CardBody>
              <form onSubmit={handleSubmit}>
                <VStack spacing="lg" align="stretch">
                  {/* Error Alert */}
                  {error && (
                    <Alert variant="error" title="Signup Failed">
                      {error}
                    </Alert>
                  )}

                  {/* Username Field */}
                  <VStack spacing="sm" align="stretch">
                    <Label htmlFor="username">Username</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="username"
                        type="text"
                        placeholder="yourname"
                        value={formData.username}
                        onChange={(e) => handleChange('username', e.target.value)}
                        className="pl-10"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Letters, numbers, and underscores only
                    </p>
                  </VStack>

                  {/* Email Field */}
                  <VStack spacing="sm" align="stretch">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="pl-10"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </VStack>

                  {/* Password Field */}
                  <VStack spacing="sm" align="stretch">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        className="pl-10"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    {formData.password && (
                      <HStack spacing="sm" align="center">
                        <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              passwordStrength.label === 'Too short' ? 'w-1/4 bg-red-500' :
                              passwordStrength.label === 'Weak' ? 'w-1/2 bg-orange-500' :
                              passwordStrength.label === 'Medium' ? 'w-2/3 bg-yellow-500' :
                              passwordStrength.label === 'Good' ? 'w-3/4 bg-yellow-600' :
                              'w-full bg-green-500'
                            }`}
                          />
                        </div>
                        <span className={`text-xs font-medium ${passwordStrength.color}`}>
                          {passwordStrength.label}
                        </span>
                      </HStack>
                    )}
                  </VStack>

                  {/* Confirm Password Field */}
                  <VStack spacing="sm" align="stretch">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleChange('confirmPassword', e.target.value)}
                        className="pl-10"
                        required
                        disabled={isSubmitting}
                      />
                      {formData.confirmPassword && formData.password === formData.confirmPassword && (
                        <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
                      )}
                    </div>
                  </VStack>

                  {/* Terms Checkbox */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => setAcceptTerms(checked === true)}
                      disabled={isSubmitting}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-gray-600 leading-tight cursor-pointer"
                    >
                      I agree to the{' '}
                      <a href="#" className="text-purple-600 hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#" className="text-purple-600 hover:underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    size="lg"
                    disabled={isSubmitting || isLoading}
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

                  <Divider label="OR SIGN UP WITH" />

                  {/* OAuth Buttons */}
                  <VStack spacing="sm" align="stretch">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      <HStack spacing="sm" align="center" justify="center">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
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

                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      <HStack spacing="sm" align="center" justify="center">
                        <Github className="w-5 h-5" />
                        <span>GitHub</span>
                      </HStack>
                    </Button>
                  </VStack>
                </VStack>
              </form>
            </CardBody>
          </Card>

          {/* Login Link */}
          <Card variant="ghost" padding="md">
            <CardBody>
              <HStack spacing="sm" align="center" justify="center">
                <span className="text-gray-600">Already have an account?</span>
                <button
                  onClick={onNavigateToLogin}
                  className="font-semibold text-purple-600 hover:text-purple-700"
                >
                  Sign in
                </button>
              </HStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </div>
  );
}
