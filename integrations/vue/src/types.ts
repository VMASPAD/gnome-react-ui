export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type CardVariant = 'default' | 'ghost' | 'outlined' | 'filled';
export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}
