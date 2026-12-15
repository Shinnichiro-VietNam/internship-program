import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Button } from '../../components/ui/Button';
import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { FormError } from '../../components/forms/FormError';
import { formErrorMessages } from '../../helper/formErrorMessages';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { parseApiError } from '../../helper/errors';

type AdminLoginValues = {
  email: string;
  password: string;
};

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);

  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(8, 'At least 8 characters').required('Required'),
  });

  const handleSubmit = async (
    values: AdminLoginValues,
    { setSubmitting, setErrors }: FormikHelpers<AdminLoginValues>,
  ) => {
    setFormError(null);
    try {
      const res = await Auth.adminLogin(values);
      useAuthStore.getState().setToken(res.data.token);
      const me = await Auth.me();
      useAuthStore.getState().setUser(me.data);
      navigate('/admin');
    } catch (err) {
      const parsed = parseApiError(err);
      if (parsed.fields) {
        const fieldErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(parsed.fields)) {
          fieldErrors[key] = messages[0];
        }
        setErrors(fieldErrors);
      } else {
        setFormError(parsed.message);
      }
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <AuthLayout title="Admin">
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
          isValid,
          isSubmitting,
          submitCount,
        }) => (
          <Form noValidate>
            <FormError
              messages={formErrorMessages(errors, submitCount, formError)}
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              required
              placeholder="Enter your email..."
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email ? errors.email : undefined}
            />
            <PasswordInput
              label="Password"
              name="password"
              required
              placeholder="Enter your password..."
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password ? errors.password : undefined}
            />
            <Button
              type="submit"
              size="lg"
              fullWidth
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </Button>
            <p className="mt-7.5 text-center font-light">
              Customer?{' '}
              <Link to="/login" className="text-accent">
                Log in here
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
}
