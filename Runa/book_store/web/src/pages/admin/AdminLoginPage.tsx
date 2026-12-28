import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { parseApiError } from '../../helper/errors';
import { fieldError, simpleAuthMessage } from '../../helper/authErrors';
import bookoryLogo from '../../assets/icons/logo.svg';
import authGrid from '../../assets/icons/grid-01.svg';
import { paths } from '../../constants/paths';

type AdminLoginValues = {
  email: string;
  password: string;
};

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Enter a valid email.')
    .required('Email is required.'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters.')
    .required('Password is required.'),
});

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (
    values: AdminLoginValues,
    { setSubmitting, setErrors }: FormikHelpers<AdminLoginValues>,
  ) => {
    setFormError(null);
    try {
      const res = await Auth.adminLogin(values);
      useAuthStore.getState().setToken(res.data.token);
      navigate(paths.admin);
      const me = await Auth.me();
      useAuthStore.getState().setUser(me.data);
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
    <div className="flex min-h-screen bg-white font-['Sora',Helvetica,sans-serif] text-text">
      <section className="flex min-h-screen w-full flex-col md:w-1/2">
        <div className="px-6 pt-8 sm:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#oklch(55.1% 0.027 264.364)] no-underline"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12.5 15 7.5 10l5-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to dashboard
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="admin-sign-in w-full max-w-105">
            <h1 className="m-0 text-[30px] leading-tight font-semibold text-[#101828]">
              Sign in
            </h1>
            <p className="mt-2 mb-8 text-sm text-[#667085]">
              Enter your email and password to sign in!
            </p>

            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={validationSchema}
              validateOnMount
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
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    required
                    placeholder="info@gmail.com"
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
                    placeholder="Enter your password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={fieldError(
                      Boolean(touched.password) || submitCount > 0,
                      errors.password,
                    )}
                  />
                  {formError && (
                    <p className="form-alert" role="alert">
                      {formError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 flex h-11 w-full items-center justify-center rounded-lg bg-[#465fff] text-sm font-medium text-white hover:bg-[#3641f5] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>
                  <p className="mt-6 text-sm text-[#667085]">
                    Customer?{' '}
                    <Link
                      to="/login"
                      className="font-medium text-[#465fff] no-underline"
                    >
                      Log in here
                    </Link>
                  </p>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </section>

      <aside
        className="relative hidden w-1/2 items-center justify-center overflow-hidden md:flex"
        style={{ backgroundColor: '#161950' }}
        aria-hidden="true"
      >
        <img
          src={authGrid}
          alt=""
          className="pointer-events-none absolute top-0 right-0 w-[42%] max-w-70"
        />
        <img
          src={authGrid}
          alt=""
          className="pointer-events-none absolute bottom-0 left-0 w-[42%] max-w-70 rotate-180"
        />
        <div className="relative z-10 flex flex-col items-center px-10 text-center">
          <img src={bookoryLogo} alt="Bookory" className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Manage books and orders for the Bookory store.
          </p>
        </div>
      </aside>
    </div>
  );
}
