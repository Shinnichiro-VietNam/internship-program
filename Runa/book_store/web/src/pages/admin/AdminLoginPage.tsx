import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Button } from '../../components/ui/Button';
import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { FormError } from '../../components/forms/FormError';
import { formErrorMessages } from '../../helper/formErrorMessages';
import { Link } from 'react-router-dom';

type AdminLoginValues = {
  email: string;
  password: string;
};

export function AdminLoginPage() {
  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(8, 'At least 8 characters').required('Required'),
  });

  return (
    <AuthLayout title="Admin">
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={validationSchema}
        validateOnMount
        onSubmit={(
          values: AdminLoginValues,
          { setSubmitting }: FormikHelpers<AdminLoginValues>,
        ) => {
          console.log(values);
          setSubmitting(false);
        }}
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
              messages={formErrorMessages(errors, submitCount, null)}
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
