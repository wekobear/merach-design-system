import { useId } from 'react';
import { Modal } from './Modal';
import { cn, type MerachCommonProps } from './utils';
import { Button } from './Button';

export type MerachDialogPosition = 'center' | 'bottom';

export interface MerachDialogProps extends MerachCommonProps {
  /** Accessory details stay centered. Bundle selection defaults to a mobile sheet. */
  preset?: 'store' | 'accessory' | 'bundle';
  /** Bottom becomes a full-width sheet on phones. Desktop stays centered. */
  position?: MerachDialogPosition;
  /** Accessible name of the corner close button. */
  closeLabel?: string;
  /** Hide the footer for informational dialogs and menus. */
  showActions?: boolean;
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** @default "确定" */
  confirmText?: string;
  /** @default "取消" */
  cancelText?: string;
  onConfirm?: () => void;
  /** @default false */
  confirmLoading?: boolean;
  /**
   * Uses the Merach error red and white text for the confirm action.
   * @default false
   */
  danger?: boolean;
  /**
   * Set to false to hide the cancel action.
   * @default true
   */
  showCancel?: boolean;
  children?: React.ReactNode;
}

export const Dialog: React.FC<MerachDialogProps> = ({
  open,
  preset,
  position = preset === 'bundle' ? 'bottom' : 'center',
  closeLabel = '关闭',
  showActions = preset !== 'bundle',
  onClose,
  title,
  description,
  confirmText = '确定',
  cancelText = '取消',
  onConfirm,
  confirmLoading = false,
  danger = false,
  showCancel = true,
  children,
  className,
  style,
}) => {
  const store = preset != null;
  const titleId = useId();
  const descriptionId = useId();
  const hasTitle = title != null && title !== '';
  const hasDescription = description != null && description !== '';

  return (
    <Modal
      open={open}
      onDismiss={onClose}
      aria-labelledby={hasTitle ? titleId : undefined}
      aria-label={hasTitle ? undefined : '弹窗'}
      aria-describedby={hasDescription ? descriptionId : undefined}
      className={cn('fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center bg-transparent open:flex backdrop:bg-black/50',
        store ? 'mv3-dialog-root' : 'p-4 backdrop:backdrop-blur-[4px]',
        store && preset !== 'accessory' && position === 'bottom' && 'mv3-dialog-sheet')}
    >
      <div
        className={cn(
          'relative w-full overflow-y-auto overscroll-contain rounded-[var(--merach-radius-modal)]',
          store ? 'mv3-dialog' : 'max-h-full max-w-[520px] bg-[var(--overlay)] p-6 shadow-[var(--merach-shadow-modal)]',
          preset === 'accessory' && 'mv3-dialog-accessory',
          preset === 'bundle' && 'mv3-dialog-bundle',
          'motion-safe:animate-[merach-zoom-in_160ms_cubic-bezier(0.22,1,0.36,1)]',
          className,
        )}
        style={style}
      >
        {(store || !showActions) && (
          <button type="button" aria-label={closeLabel} className="mv3-dialog-close" onClick={onClose} disabled={confirmLoading}>×</button>
        )}
        {(hasTitle || hasDescription) && (
          <div className={store ? undefined : "mb-4"}>
            {hasTitle && (
              <h2
                id={titleId}
                className={store ? 'mv3-dialog-title' : 'text-[16.5px] font-semibold tracking-[-0.01em] text-[var(--foreground)]'}
              >
                {title}
              </h2>
            )}
            {hasDescription && (
              <div id={descriptionId} className={store ? 'mv3-dialog-description' : 'mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted)]'}>
                {description}
              </div>
            )}
          </div>
        )}
        {children && <div className={store ? 'mv3-dialog-body' : 'text-[14px] text-[var(--foreground)]'}>{children}</div>}
        {showActions && <div className={cn('mt-5 flex flex-wrap items-center', store ? 'gap-2' : 'justify-end gap-2.5')}>
          {showCancel && (
            <Button preset={store ? 'dialog' : undefined} variant="secondary" size="md" onClick={onClose} disabled={confirmLoading}>
              {cancelText}
            </Button>
          )}
          <Button
            preset={store ? 'dialog' : undefined}
            variant={danger ? 'danger' : 'primary'}
            size="md"
            loading={confirmLoading}
            onClick={onConfirm ?? onClose}
          >
            {confirmText}
          </Button>
        </div>}
      </div>
    </Modal>
  );
};

Dialog.displayName = 'Merach.Dialog';
