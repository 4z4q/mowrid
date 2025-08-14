"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export const CheckboxFilter = ({
  title,
  options,
  prefix,
  value,
  onChange,
}: {
  title: string;
  options: { id: string; value: string }[];
  prefix: string;
  value: string;
  onChange: (value: string) => void;
}) => {
  // console.log(options);

  const handleCheckboxChange = (option: string) => {
    console.log(option);
    onChange((prev) => (prev === option ? "" : option));
  };

  return (
    <div className="rounded-lg border p-4 space-y-4">
      <h3 className="font-medium">{title}</h3>
      <div className="space-y-2">
        {options.map((option) => (
          <div key={option.id} className="flex items-center space-x-2">
            <Checkbox
              id={`${prefix}-${option}`}
              value={option.value}
              checked={option.value === value}
              onClick={() => handleCheckboxChange(option.value)}
            />
            <Label className="pr-1" htmlFor={`${prefix}-${option}`}>
              {option.value}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};
