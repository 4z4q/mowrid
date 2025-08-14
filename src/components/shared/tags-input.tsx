"use client";

import type React from "react";

import { useState, type KeyboardEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface TagsInputProps {
  placeholder?: string;
  value?: string[];
  onChange?: (tags: string[]) => void;
  maxTags?: number;
  className?: string;
}

export default function TagsInput({
  placeholder = "Add tags...",
  value = [],
  onChange,
  maxTags,
  className = "",
}: TagsInputProps) {
  const [tags, setTags] = useState<string[]>(value);
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      if (maxTags && tags.length >= maxTags) {
        return;
      }
      const newTags = [...tags, trimmedTag];
      setTags(newTags);
      onChange?.(newTags);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(newTags);
    onChange?.(newTags);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const handleInputBlur = () => {
    if (inputValue.trim()) {
      addTag(inputValue);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className={`flex  flex-wrap items-center gap-1 transition-all duration-300 border rounded-md px-2 py-1 min-h-[40px] ${className}`}
      >
        {tags.map((tag, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="flex items-center gap-1 text-sm px-2 py-1 bg-blue-500 text-white dark:bg-blue-600"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="ml-1  transition-all duration-300"
              aria-label={`Remove ${tag} tag`}
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={handleInputBlur}
          placeholder={tags.length === 0 ? placeholder : ""}
          disabled={maxTags ? tags.length >= maxTags : false}
          className="flex-1 min-w-[100px] border-none outline-none bg-transparent text-sm"
        />
      </div>

      {maxTags && (
        <p className="text-sm text-muted-foreground mt-2">
          {tags.length}/{maxTags} tags
        </p>
      )}
      <div className="mt-2 text-xs text-muted-foreground">
        أدخل علامات مفصولة بفواصل أو اضغط على Enter لإضافة خدمات جديدة. اضغط على
        زر X لإزالة الخدمات.
      </div>
    </div>
  );
}
