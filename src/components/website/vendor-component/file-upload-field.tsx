import { Upload, CheckCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface FileUploadFieldProps {
  id: string;
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  acceptedTypes?: string;
  helperText?: string;
}

export const FileUploadField: React.FC<FileUploadFieldProps> = ({
  id,
  label,
  file,
  onChange,
  error,
  acceptedTypes = "image/*,.pdf",
  helperText = "PNG, JPG أو PDF (حد أقصى 5 ميجابايت)",
}) => {
  return (
    <div className="space-y-3 text-right">
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-amber-400 transition-colors"
        onClick={() => document.getElementById(id)?.click()}
      >
        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
        <div className="space-y-2">
          <p className="text-sm text-gray-600">
            {file ? file.name : "اضغط للرفع أو اسحب الملف هنا"}
          </p>
          <p className="text-xs text-gray-500">{helperText}</p>
          <input
            id={id}
            type="file"
            accept={acceptedTypes}
            className="hidden"
            onChange={(e) => onChange(e.target.files?.[0] || null)}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              document.getElementById(id)?.click();
            }}
            className="mt-2"
          >
            اختر ملف
          </Button>
        </div>

        {file && (
          <div className="mt-2 flex items-center justify-center">
            <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
            <span className="text-sm text-green-600">تم رفع الملف</span>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
