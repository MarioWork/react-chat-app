import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Session } from '@app-types/models';
import type { ChatBackend, SignUpDetails } from '@backend';
import Button from '@components/Button';
import ErrorText from '@components/ErrorText';
import TextField from '@components/TextField';
import { Card, Form, Page, SwitchButton } from './AuthPage.styled';

type Props = { backend: ChatBackend; onAuthenticated: (session: Session) => void };

const EMPTY_FORM: SignUpDetails = { username: '', password: '', fullName: '', phoneNumber: '' };

function AuthPage({ backend, onAuthenticated }: Props) {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const title = isLogin ? 'Log in' : 'Sign up';

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSwitch() {
    setIsLogin(!isLogin);
    setError('');
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setIsSending(true);
    const { username, password } = form;
    const result = isLogin ? await backend.logIn({ username, password }) : await backend.signUp(form);
    setIsSending(false);
    if (result.success) onAuthenticated(result.data);
    else setError(result.error);
  }

  const getFieldProps = (name: keyof SignUpDetails) => ({ name, value: form[name], onChange: handleChange });

  return (
    <Page>
      <Card>
        <h1>{title}</h1>
        <Form onSubmit={(event) => void handleSubmit(event)}>
          {backend.notice ? <p>{backend.notice}</p> : null}
          <TextField label="Username" autoComplete="username" required {...getFieldProps('username')} />
          <TextField
            label="Password"
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            required
            {...getFieldProps('password')}
          />
          {isLogin ? null : (
            <>
              <TextField label="Full name" autoComplete="name" required {...getFieldProps('fullName')} />
              <TextField
                label="Phone number (optional)"
                type="tel"
                autoComplete="tel"
                {...getFieldProps('phoneNumber')}
              />
            </>
          )}
          {error ? <ErrorText>{error}</ErrorText> : null}
          <Button type="submit" disabled={isSending}>
            {isSending ? 'Please wait...' : title}
          </Button>
          <SwitchButton type="button" onClick={handleSwitch}>
            {isLogin ? 'I need an account' : 'I already have an account'}
          </SwitchButton>
        </Form>
      </Card>
    </Page>
  );
}

export default AuthPage;
