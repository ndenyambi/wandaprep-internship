export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "type"> {
  label: string;
  name: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  error?: string;
}

export interface ButtonProps {
  text: string;
  className?: string;
  isLoading?: boolean;
}
