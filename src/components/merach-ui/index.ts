// Atoms — tokens and shared utilities
export { cn, useControllableState, roundToDigits, clamp, formatThousands, MERACH } from './utils';
export type { MerachSize, MerachIntent, MerachCommonProps, ControllableOptions } from './utils';

// Molecules — actions and form controls
export { Button } from './Button';
export type { MerachButtonProps, MerachButtonShape, MerachButtonType, MerachButtonVariant } from './Button';
export { Link } from './Link';
export type { MerachLinkProps, MerachLinkVariant } from './Link';
export { Input } from './Input';
export type { MerachInputProps, MerachInputShape, MerachInputStatus } from './Input';
export { InputNumber } from './InputNumber';
export type { MerachInputNumberProps } from './InputNumber';
export { Checkbox, CheckboxGroup } from './Checkbox';
export type { MerachCheckboxProps, MerachCheckboxGroupProps, MerachCheckboxGroupDirection } from './Checkbox';
export { Radio, RadioGroup } from './Radio';
export type { MerachRadioProps, MerachRadioGroupProps, MerachRadioGroupDirection, MerachRadioVariant } from './Radio';
export { Switch } from './Switch';
export type { MerachSwitchProps, MerachSwitchSize } from './Switch';
export { Rate } from './Rate';
export type { MerachRateProps, MerachRateSize } from './Rate';
export { Slider } from './Slider';
export type { MerachSliderProps } from './Slider';

// Molecules — data display
export { Avatar } from './Avatar';
export type { MerachAvatarProps, MerachAvatarShape } from './Avatar';
export { Badge } from './Badge';
export type { MerachBadgeProps, MerachBadgeIntent } from './Badge';
export { Tag } from './Tag';
export type { MerachTagProps, MerachTagShape, MerachTagSize, MerachTagVariant } from './Tag';
export { Progress } from './Progress';
export type { MerachProgressProps } from './Progress';
export { Price } from './Price';
export type { MerachPriceProps, MerachPriceSize, MerachPriceTone } from './Price';

// Molecules — navigation
export { Tabs } from './Tabs';
export type { MerachTabsProps, MerachTabItem, MerachTabsVariant } from './Tabs';
export { Breadcrumb } from './Breadcrumb';
export type { MerachBreadcrumbProps, MerachBreadcrumbItem } from './Breadcrumb';
export { Steps } from './Steps';
export type { MerachStepsProps, MerachStepItem, MerachStepsDirection } from './Steps';
export { Pagination } from './Pagination';
export type { MerachPaginationProps } from './Pagination';

// Molecules — feedback and overlays
export { Dialog } from './Dialog';
export type { MerachDialogProps } from './Dialog';
export { Drawer } from './Drawer';
export type { MerachDrawerProps, MerachDrawerSide, MerachDrawerTone } from './Drawer';
export { Alert, Toast } from './Alert';
export type { MerachAlertProps, MerachAlertIntent, MerachToastProps, MerachToastIntent } from './Alert';
export { Tooltip } from './Tooltip';
export type { MerachTooltipProps, MerachTooltipPlacement } from './Tooltip';
export { Skeleton } from './Skeleton';
export type { MerachSkeletonProps } from './Skeleton';
export { Empty } from './Empty';
export type { MerachEmptyProps, MerachEmptyStatus } from './Empty';

// Organisms — content and commerce
export { Card } from './Card';
export type { MerachCardProps, MerachCardSurface } from './Card';
export { Collapse } from './Collapse';
export type { MerachCollapseProps, MerachCollapseItem } from './Collapse';
export { ProductCard } from './ProductCard';
export type {
  MerachProductCardProps,
  MerachProductBadge,
  MerachProductBadgeIntent,
  MerachProductMetric,
} from './ProductCard';
