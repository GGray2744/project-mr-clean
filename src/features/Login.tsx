import { type ComponentPropsWithRef, type FormEvent, useCallback } from 'react';

import Button from '~components/button';
import Input from '~components/input';

type LoginFormElement = {
  readonly elements: LoginFormElements;
} & HTMLFormElement;

type LoginFormElements = {
  password: string;
  username: string;
} & HTMLFormControlsCollection;

const Login = (props: Readonly<ComponentPropsWithRef<'form'>>) => {
  const doSubmit = useCallback((e: FormEvent<LoginFormElement>) => {
    e.preventDefault();

    // ToDo: Form submit logic
    // Where should the logic live? How do we handle field errors?
    // Just put it all in here for now. Figure out the rest later.
  });

  return (
    <form
      onSubmit={doSubmit}
      {...props}
    >
      <Input
        required
        name="username"
      />
      <Input
        required
        name="password"
      />
      <Button type="submit">
        Submit
      </Button>
    </form>
  );
};

export default Login;
