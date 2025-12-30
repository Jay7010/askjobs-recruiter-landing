import { forwardRef, useCallback, useState } from "react";
import { type VariantProps } from "class-variance-authority";
import { Loader2, LogIn, LogOut } from "lucide-react";
import { Button, buttonVariants } from "./button";

export interface SignInButtonProps
  extends Omit<React.ComponentProps<"button">, "onClick">,
    VariantProps<typeof buttonVariants> {
  showIcon?: boolean;
  signInText?: string;
  signOutText?: string;
}

export const SignInButton = forwardRef<HTMLButtonElement, SignInButtonProps>(
  (
    {
      showIcon = true,
      signInText = "Sign In",
      signOutText = "Sign Out",
      className,
      variant,
      size,
      ...props
    },
    ref,
  ) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = useCallback(async () => {
      setIsLoading(true);
      await new Promise((r) => setTimeout(r, 600)); // fake delay
      setIsAuthenticated((prev) => !prev);
      setIsLoading(false);
    }, []);

    const icon = isLoading ? (
      <Loader2 className="size-4 animate-spin" />
    ) : isAuthenticated ? (
      <LogOut className="size-4" />
    ) : (
      <LogIn className="size-4" />
    );

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        variant={variant}
        size={size}
        className={className}
        disabled={isLoading}
        {...props}
      >
        {showIcon && icon}
        {isAuthenticated ? signOutText : signInText}
      </Button>
    );
  },
);

SignInButton.displayName = "SignInButton";
