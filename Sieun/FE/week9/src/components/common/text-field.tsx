import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Icon, type IconName } from "./icon";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: IconName;
  /** 입력칸 오른쪽에 붙는 버튼(예: 중복 확인) */
  action?: ReactNode;
  /** 입력칸 아래 안내 문구. isError면 빨간색으로 보여요. */
  message?: string;
  isError?: boolean;
}

export function TextField({ label, icon, action, message, isError = false, className, ...inputProps }: TextFieldProps) {
  const inputId = useId();
  const messageId = useId();

  return (
    <div className={className}>
      <label htmlFor={inputId} className="text-[13px] font-semibold">
        {label}
      </label>
      <div
        className={cn(
          "mt-2 flex h-12 items-center gap-2 rounded-lg border bg-surface px-4 focus-within:border-fg",
          isError ? "border-danger focus-within:border-danger" : "border-line",
          inputProps.disabled && "bg-page",
        )}
      >
        {icon && <Icon name={icon} className="size-[18px] text-fg-tertiary" />}
        <input
          id={inputId}
          aria-invalid={isError}
          aria-describedby={message ? messageId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-fg-tertiary disabled:text-fg-secondary"
          {...inputProps}
        />
        {action}
      </div>
      {message && (
        <p id={messageId} className={cn("mt-1.5 text-xs", isError ? "text-danger" : "text-fg-tertiary")}>
          {message}
        </p>
      )}
    </div>
  );
}

interface FieldActionButtonProps {
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}

/** 입력칸 안에 들어가는 작은 텍스트 버튼이에요. */
export function FieldActionButton({ disabled, onClick, children }: FieldActionButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="shrink-0 text-[13px] font-semibold text-action hover:text-action-hover disabled:text-fg-tertiary"
    >
      {children}
    </button>
  );
}
