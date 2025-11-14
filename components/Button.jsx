import React from "react";

function Button({ children, href, variant = "neutral", className }) {
  const styles = {
    base: "px-4 py-3 rounded-lg leading-none text-sm font-semibold cursor-pointer transition ease duration-300 hover:-translate-y-1 shadow hover:shadow-lg flex items-center justify-center",
    primary: "bg-primary text-background shadow-primary/20",
    secondary: "hover:text-primary shadow-foreground/10 bg-foreground/20",
    accent: "bg-accent text-background shadow-accent/10",
    neutral: "hover:text-primary",
  };

  if (href)
    return (
      <a
        target="_blank"
        href={href}
        className={`${styles.base} ${styles[variant]} ${className}`}
      >
        {children}
      </a>
    );

  return (
    <button className={`${styles.base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}

export default Button;
