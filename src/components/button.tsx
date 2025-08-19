import type { ComponentPropsWithRef } from 'react';

type ButtonProps = Readonly<{
  // ToDo: props
} & ComponentPropsWithRef<'button'>>;

const Button = ({
  children,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    {...props}
  >
    { children }
  </button>
);

export default Button;
