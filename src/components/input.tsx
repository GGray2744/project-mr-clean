import type { ComponentPropsWithRef } from 'react';

type InputProps = Readonly<{
  // ToDo: props
} & ComponentPropsWithRef<'input'>>;

const Input = ({
  ref,
  type = 'text',
  ...props
}: InputProps) => (
  <input
    ref={ref}
    type={type}
    {...props}
  />
);

export default Input;
