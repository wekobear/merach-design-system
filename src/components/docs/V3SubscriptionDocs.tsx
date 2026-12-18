import { useState } from 'react';
import { Input, SubscribeForm } from '../merach-ui';
import { CodeBlock, Section } from '../MerachComponentDocs';

type PreviewProps = { phone: boolean };

export function InputPreview({ phone }: PreviewProps) {
  const [invalid, setInvalid] = useState(false);
  return (
    <div className="grid min-w-0 gap-4">
      <Section
        title="首页订阅输入框"
        note={`preset="subscribe" · ${phone ? '手机 245 × 53px，左右内边距 16px' : '桌面 279 × 60px，左右内边距 20px'}，圆角 8px。输入错误格式后移开焦点可查看提示。`}
      >
        <div className="mv3-subscription-preview">
          <Input
            preset="subscribe" type="email" aria-label="Email address" placeholder="Enter your e-mail"
            status={invalid ? 'error' : 'default'}
            helperText={invalid ? '请输入有效的邮箱地址。' : undefined}
            onBlur={event => setInvalid(!event.currentTarget.validity.valid)}
            onChange={() => setInvalid(false)}
          />
        </div>
      </Section>
      <CodeBlock code={`import { Input } from '@/components/merach-ui';

<Input
  preset="subscribe"
  type="email"
  aria-label="Email address"
  placeholder="Enter your e-mail"
/>`} />
    </div>
  );
}

export function SubscribeFormPreview({ phone }: PreviewProps) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Section
      className="mv3-doc-control"
      title="首页订阅表单"
      note={`${phone ? '手机 340 × 53px' : '桌面 378 × 60px'} · 输入框与按钮间隔 8px，按钮左右内边距 20px。`}
    >
      <div className="mv3-subscription-preview">
        <SubscribeForm
          onChange={() => setSubmitted(false)}
          onSubscribe={() => setSubmitted(true)}
          description={<span role="status">{submitted
            ? '邮箱格式校验通过，未发送或保存。'
            : '仅供本地演示，不会发送或保存邮箱。'}</span>}
        />
      </div>
    </Section>
  );
}
