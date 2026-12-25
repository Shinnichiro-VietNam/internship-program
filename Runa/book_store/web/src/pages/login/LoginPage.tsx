import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { Button } from '../../components/ui/Button';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { parseApiError } from '../../helper/errors';
import { fieldError, simpleAuthMessage } from '../../helper/authErrors';
import { paths } from '../../constants/paths';

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Enter a valid email.')
    .required('Email is required.'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters.')
    .required('Password is required.'),
});

type LoginValues = {
  email: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (
    values: LoginValues,
    { setSubmitting, setErrors }: FormikHelpers<LoginValues>,
  ) => {
    setFormError(null);
    try {
      const res = await Auth.login(values);
      useAuthStore.getState().setToken(res.data.token, remember);
      const me = await Auth.me();
      useAuthStore.getState().setUser(me.data);
      navigate(paths.home);
    } catch (err) {
      const parsed = parseApiError(err);
      if (parsed.fields) {
        const fieldErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(parsed.fields)) {
          fieldErrors[key] = messages[0];
        }
        setErrors(fieldErrors);
      } else {
        setFormError(simpleAuthMessage(parsed.message));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Login">
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          isSubmitting,
          submitCount,
        }) => (
          <Form noValidate>
            <h2 className="form-title">Login</h2>
            {formError && (
              <p className="form-alert" role="alert">
                {formError}
              </p>
            )}
            <Input
              label="Email address"
              name="email"
              type="email"
              required
              placeholder="Enter your email..."
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={fieldError(
                Boolean(touched.email) || submitCount > 0,
                errors.email,
              )}
            />
            <PasswordInput
              label="Password"
              name="password"
              required
              placeholder="Enter your password..."
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={fieldError(
                Boolean(touched.password) || submitCount > 0,
                errors.password,
              )}
            />

            <label className="rememberme" htmlFor="rememberme">
              <input
                id="rememberme"
                name="rememberme"
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <p className="lost_password">
              <a href="#">Lost your password?</a>
            </p>

            <Button
              type="submit"
              size="lg"
              fullWidth
              disabled={isSubmitting}
              className="auth-submit clear-both"
            >
              {isSubmitting ? 'Logging in…' : 'Log in'}
            </Button>
            <p className="mt-7.5 text-center font-light">
              No account yet?{' '}
              <Link to={paths.register} className="text-accent">
                Register
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
}
