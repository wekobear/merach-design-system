import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { cn, useControllableState, type MerachCommonProps } from './utils';

export interface MerachSubscribeFormProps extends MerachCommonProps {
  value?: string;
  defaultValue?: string;
  onChange?: (email: string) => void;
  /** Receives a valid address. The form never makes its own network request. */
  onSubscribe: (email: string) => void | Promise<void>;
  label?: string;
  placeholder?: string;
  submitText?: string;
  description?: ReactNode;
  /** Shown if onSubscribe throws or rejects. */
  failureText?: string;
  disabled?: boolean;
}

export const SubscribeForm: React.FC<MerachSubscribeFormProps> = ({
  value, defaultValue = '', onChange, onSubscribe, label = 'Email address',
  placeholder = 'Enter your e-mail', submitText = 'Submit', description,
  failureText = 'Unable to subscribe. Please try again.', disabled = false, className, style,
}) => {
  const [email, setEmail] = useControllableState({ value, defaultValue, finalValue: '', onChange });
  const descriptionId = useId();
  const pending = useRef(false);
  const [status, setStatus] = useState<'idle' | 'pending' | 'error'>('idle');
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current || disabled) return;
    pending.current = true;
    setStatus('pending');
    try {
      await onSubscribe(email.trim());
      setStatus('idle');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  };
  return (
    <div className={cn('mv3-subscribe', className)} style={style}>
      <form onSubmit={submit} aria-label={label} aria-busy={status === 'pending'}>
        <Input preset="subscribe" type="email" required autoComplete="email" name="email"
          aria-label={label} placeholder={placeholder} value={email}
          aria-describedby={description != null ? descriptionId : undefined}
          disabled={disabled} readOnly={status === 'pending'}
          onChange={next => { setStatus('idle'); setEmail(next); }} />
        <Button variant="primary" preset="subscribe" type="submit" disabled={disabled} loading={status === 'pending'}>
          {submitText}
        </Button>
      </form>
      {status === 'error' && <p role="alert">{failureText}</p>}
      {description != null && <div id={descriptionId} className="mv3-subscribe-note">{description}</div>}
    </div>
  );
};

SubscribeForm.displayName = 'Merach.SubscribeForm';
