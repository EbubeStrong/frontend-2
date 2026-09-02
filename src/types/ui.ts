import type { VariantProps } from "class-variance-authority";
import type { FieldValues, FieldPath } from "react-hook-form";
import { buttonVariants, Button } from "@/components/ui/Button";

// Reusable size type for the project's Button variants
export type ButtonVariantSize = VariantProps<typeof buttonVariants>["size"];

// Sizes used by SearchButton specifically — kept as a small union
export type SearchButtonSize = "small" | "default" | "medium";

// ===== SEARCH COMPONENT PROPS =====

export type SearchButtonProps = React.ComponentProps<typeof Button> & {
  backgroundColor?: string;
  size?: SearchButtonSize;
  label?: string;
  searchIcon?: false | React.ReactNode;
};

export type FieldGroupProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
  labelClassName?: string;
};

export type SearchInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  inputClassName?: string;
  searchButtonProps?: React.ComponentProps<typeof Button>;
  searchButtonLabel?: React.ReactNode;
};

// ===== UI COMPONENT PROPS =====

export type PanelCardProps = {
  children: React.ReactNode;
  className?: string;
};

export interface RatingProps {
  rating: number;
  max?: number;
  className?: string;
}

export type SectionHeadingProps = {
  title: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  buttonClassName?: string;
};

export type SwiperCarouselProps<T> = {
  items: T[];
  className?: string;
  slideClassName?: string;
  spaceBetween?: number;
  centeredSlides?: boolean;
  slidesOffsetBefore?: number;
  slidesOffsetAfter?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
};

export type ToggleRowProps = {
  label: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  className?: string;
  labelClassName?: string;
};

export interface DatePickerProps {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  value?: Date | undefined;
  onChange?: (date: Date | undefined) => void;
}

export interface LoadingWrapperProps {
  children: React.ReactNode;
  delay?: number;
  skeletonClassName?: string;
}

// ===== LAYOUT PROPS =====

export type HeaderProps = {
  animateOnMount?: boolean;
  Visible?: boolean;
};

export type ContainerProps = Readonly<
  React.PropsWithChildren<{
    className?: string;
  }>
>;

// ===== SEARCH FORM =====

export type SearchFormTheme = "dark" | "light";

export interface SearchFormProps {
  showDestination?: boolean;
  theme?: SearchFormTheme;
  heading?: string;
  destinationLabel?: string;
  fromLabel?: string;
  toLabel?: string;
  travelersLabel?: string;
  destinationPlaceholder?: string;
  travelersPlaceholder?: string;
  buttonLabel?: string;
  searchIcon?: boolean;
  className?: string;
  gridClassName?: string;
  fieldClassName?: string;
  fieldStyle?: React.CSSProperties;
}

// ===== FORM INTERNAL =====

export type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

export type FormItemContextValue = {
  id: string;
};

// ===== INPUT =====

export type FieldStatus = "success" | "error";

// ===== SIDEBAR =====

export type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

export default {} as const;
