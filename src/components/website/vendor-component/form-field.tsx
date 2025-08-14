"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Eye, EyeOff } from "lucide-react";

interface FormFieldProps {
  id: string;
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password";
  placeholder?: string;
  error?: string;
  hint?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  placeholder = "",
  error,
  hint,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const currentType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-2 text-right">
      <Label htmlFor={id} className="text-sm font-medium text-muted-foreground">
        {label}
      </Label>
      <div className="relative">
        <Icon className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          id={id}
          type={currentType}
          placeholder={placeholder}
          className="pr-10 pl-10 text-right"
          value={value}
          onChange={(e) => {
            console.log(`Input changed: ${e.target.value}`);
            onChange(e.target.value);
          }}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute left-3 top-3 h-4 w-4 text-gray-400 transition-all duration-300 hover:text-gray-600"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
};

export default FormField;
