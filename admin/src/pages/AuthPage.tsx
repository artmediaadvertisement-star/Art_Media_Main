import React, { useState } from 'react';
import {
  Button,
  Checkbox,
  Form,
  Grid,
  Input,
  Segmented,
  Typography,
  message,
} from 'antd';
import {
  LockOutlined,
  MailOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import artMediaLogo from '../assets/art-media-logo.png';
import { loginAdmin, signupAdmin, toAdminProfile } from '../lib/api';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

export type AuthMode = 'signin' | 'signup';

interface SignInValues {
  email: string;
  password: string;
  remember?: boolean;
}

interface SignUpValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const BRAND = {
  primaryBlue: '#1668B2',
  deepHover: '#10518C',
  softTint: '#EEF5FC',
  pureCanvas: '#FFFFFF',
  surfaceGray: '#F6F8FB',
  primaryInk: '#0A0A0A',
  bodySlate: '#4B5563',
  mutedText: '#6B7280',
  borderSubtle: '#E5E7EB',
};

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const isDesktop = Boolean(screens.lg);

  const initialMode: AuthMode =
    location.pathname === '/signup' ? 'signup' : 'signin';
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<AuthMode | null>(null);
  const [messageApi, contextHolder] = message.useMessage();

  const [signInForm] = Form.useForm<SignInValues>();
  const [signUpForm] = Form.useForm<SignUpValues>();

  const handleModeChange = (nextMode: AuthMode) => {
    setSubmitSuccess(null);
    setMode(nextMode);
    navigate(nextMode === 'signup' ? '/signup' : '/login', { replace: true });
  };

  const handleSignIn = async (values: SignInValues) => {
    setSubmitting(true);
    setSubmitSuccess(null);
    try {
      const { user } = await loginAdmin({
        email: values.email,
        password: values.password,
        remember: values.remember,
      });
      try {
        localStorage.setItem(
          'artmedia_admin_profile',
          JSON.stringify(toAdminProfile(user))
        );
      } catch {
        // Ignore storage errors
      }
      setSubmitting(false);
      setSubmitSuccess('signin');
      messageApi.success(`Signed in as ${user.email}`);
      setTimeout(() => navigate('/dashboard'), 950);
    } catch (err) {
      messageApi.error(
        err instanceof Error ? err.message : 'Unable to sign in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignUp = async (values: SignUpValues) => {
    setSubmitting(true);
    setSubmitSuccess(null);
    try {
      const res = await signupAdmin({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      setSubmitting(false);
      setSubmitSuccess('signup');
      messageApi.success(res.message);
      setTimeout(() => {
        signUpForm.resetFields();
        handleModeChange('signin');
      }, 1500);
    } catch (err) {
      messageApi.error(
        err instanceof Error ? err.message : 'Unable to submit request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: BRAND.surfaceGray,
      }}
    >
      {contextHolder}

      {/* Centered Auth Form Panel */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isDesktop ? '48px 24px' : '32px 16px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 460,
            backgroundColor: BRAND.pureCanvas,
            borderRadius: 16,
            padding: isDesktop ? '40px 40px 32px' : '32px 24px 24px',
            border: `1px solid ${BRAND.borderSubtle}`,
            boxShadow: '0 12px 32px rgba(10, 10, 10, 0.05)',
          }}
        >
          {/* Brand Logo */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              marginBottom: 28,
            }}
          >
            <img
              src={artMediaLogo}
              alt="Art Media Ads (P) Limited"
              style={{
                height: 54,
                width: 'auto',
                objectFit: 'contain',
                marginBottom: 18,
              }}
            />

            <Title
              level={2}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 28,
                fontWeight: 700,
                color: BRAND.primaryInk,
                letterSpacing: '-0.02em',
              }}
            >
              {mode === 'signin' ? 'Welcome back!' : 'Request admin access'}
            </Title>
            <Text
              style={{
                marginTop: 6,
                fontSize: 14,
                color: BRAND.bodySlate,
              }}
            >
              {mode === 'signin'
                ? 'Sign in with your authorized Art Media credentials.'
                : 'Create your Art Media admin account.'}
            </Text>
          </div>

          {/* Mode Switcher */}
          <Segmented
            block
            size="large"
            value={mode}
            onChange={(val) => handleModeChange(val as AuthMode)}
            options={[
              { label: 'Sign In', value: 'signin' },
              { label: 'Sign Up', value: 'signup' },
            ]}
            style={{
              marginBottom: 24,
              padding: 4,
              backgroundColor: BRAND.surfaceGray,
              borderRadius: 10,
            }}
          />

          {mode === 'signin' ? (
            <Form<SignInValues>
              form={signInForm}
              layout="vertical"
              requiredMark={false}
              onFinish={handleSignIn}
              initialValues={{ remember: true }}
              size="large"
            >
              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Work Email
                  </span>
                }
                name="email"
                rules={[
                  { required: true, message: 'Please enter your work email.' },
                  { type: 'email', message: 'Enter a valid email address.' },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="name@artmediaadvt.com"
                  className="auth-input-surface"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Password
                  </span>
                }
                name="password"
                rules={[
                  { required: true, message: 'Please enter your password.' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="Enter your password"
                  className="auth-input-surface"
                />
              </Form.Item>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 22,
                }}
              >
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox style={{ color: BRAND.bodySlate }}>
                    Keep me signed in
                  </Checkbox>
                </Form.Item>
                <Button
                  type="link"
                  style={{
                    padding: 0,
                    height: 'auto',
                    color: BRAND.primaryBlue,
                    fontWeight: 500,
                  }}
                  onClick={() =>
                    messageApi.info(
                      'Contact the system administrator to reset your password.'
                    )
                  }
                >
                  Forgot password?
                </Button>
              </div>

              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={submitting}
                  className={`auth-primary-btn ${
                    submitSuccess === 'signin' ? 'auth-btn-success' : ''
                  }`}
                >
                  {submitSuccess === 'signin' ? (
                    <span className="auth-success-content">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path
                          className="auth-checkmark-path"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Signed in
                    </span>
                  ) : (
                    'Sign In to Dashboard'
                  )}
                </Button>
              </Form.Item>
            </Form>
          ) : (
            <Form<SignUpValues>
              form={signUpForm}
              layout="vertical"
              requiredMark={false}
              onFinish={handleSignUp}
              size="large"
            >
              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Full Name
                  </span>
                }
                name="fullName"
                rules={[
                  { required: true, message: 'Please enter your full name.' },
                ]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="Enter your full name"
                  className="auth-input-surface"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Work Email
                  </span>
                }
                name="email"
                rules={[
                  { required: true, message: 'Please enter your work email.' },
                  { type: 'email', message: 'Enter a valid email address.' },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="name@artmediaadvt.com"
                  className="auth-input-surface"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Password
                  </span>
                }
                name="password"
                rules={[
                  { required: true, message: 'Please create a password.' },
                  {
                    min: 8,
                    message: 'Password must be at least 8 characters.',
                  },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="Minimum 8 characters"
                  className="auth-input-surface"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span style={{ fontWeight: 600, color: BRAND.primaryInk }}>
                    Confirm Password
                  </span>
                }
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm your password.' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error('Passwords do not match.')
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: BRAND.mutedText }} />}
                  placeholder="Re-enter your password"
                  className="auth-input-surface"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={submitting}
                  className={`auth-primary-btn ${
                    submitSuccess === 'signup' ? 'auth-btn-success' : ''
                  }`}
                >
                  {submitSuccess === 'signup' ? (
                    <span className="auth-success-content">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path
                          className="auth-checkmark-path"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Waiting for admin approval
                    </span>
                  ) : (
                    'Create Admin Account'
                  )}
                </Button>
              </Form.Item>
            </Form>
          )}

        </div>
      </main>
    </div>
  );
};

export default AuthPage;
