"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { Copy } from "lucide-react";

const CopyButton = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mt-4">
      <span className="text-sm text-muted-foreground">كود الخصم</span>
      <div className="mt-1 flex items-center gap-2">
        <div className="flex-1 rounded-md border bg-muted p-2 text-center">
          <span className="font-mono text-lg font-bold">{code}</span>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={copyCode}
          className="h-10 w-10"
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
      {copied && (
        <p className="mt-1 text-center text-xs text-green-600 transition-all duration-300">
          تم نسخ الكود!
        </p>
      )}
    </div>
  );
};

export default CopyButton;
