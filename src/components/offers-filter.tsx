"use client";

import { useState } from "react";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { allowedCategories } from "@/constants/services-data";
import { CheckboxFilter } from "./website/services-component/filters/CheckboxFilter";

export type SortOption =
  | "newest"
  | "expiringSoon"
  | "highestDiscount"
  | "lowestPrice"
  | "highestPrice";
export type FilterOptions = {
  categories: string[];
  featured: boolean;
  expiringSoon: boolean;
};

interface OffersFilterProps {
  onSortChange: (sort: SortOption) => void;
  onFilterChange: (filters: FilterOptions) => void;
  activeSort: SortOption;
  activeFilters: FilterOptions;
}

export function OffersFilter({
  onSortChange,
  onFilterChange,
  activeSort,
  activeFilters,
}: OffersFilterProps) {
  const [localFilters, setLocalFilters] =
    useState<FilterOptions>(activeFilters);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "newest", label: "الأحدث" },
    { value: "expiringSoon", label: "ينتهي قريباً" },
    { value: "highestDiscount", label: "أعلى خصم" },
    { value: "lowestPrice", label: "السعر: من الأقل للأعلى" },
    { value: "highestPrice", label: "السعر: من الأعلى للأقل" },
  ];

  const getSortLabel = (value: SortOption) => {
    return (
      sortOptions.find((option) => option.value === value)?.label || "الأحدث"
    );
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    setLocalFilters((prev) => {
      if (checked) {
        return { ...prev, categories: [...prev.categories, category] };
      } else {
        return {
          ...prev,
          categories: prev.categories.filter((c) => c !== category),
        };
      }
    });
  };

  const handleFeaturedChange = (checked: boolean) => {
    setLocalFilters((prev) => ({ ...prev, featured: checked }));
  };

  const handleExpiringSoonChange = (checked: boolean) => {
    setLocalFilters((prev) => ({ ...prev, expiringSoon: checked }));
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const clearFilters = () => {
    const resetFilters = {
      categories: [],
      featured: false,
      expiringSoon: false,
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const activeFilterCount =
    (activeFilters.categories.length > 0 ? 1 : 0) +
    (activeFilters.featured ? 1 : 0) +
    (activeFilters.expiringSoon ? 1 : 0);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-semibold">العروض والخصومات</h2>
        {activeFilterCount > 0 && (
          <Badge variant="secondary" className="mr-2">
            {activeFilterCount}{" "}
            {activeFilterCount === 1 ? "فلتر نشط" : "فلاتر نشطة"}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Sort Dropdown - Desktop */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="hidden sm:flex">
              ترتيب حسب: {getSortLabel(activeSort)}
              <ChevronDown className="mr-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>ترتيب العروض</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {sortOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => onSortChange(option.value)}
                  className="flex justify-between"
                >
                  {option.label}
                  {activeSort === option.value && <Check className="h-4 w-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Filter Sheet - Both Mobile and Desktop */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              <span>فلترة</span>
              {activeFilterCount > 0 && (
                <Badge
                  variant="secondary"
                  className="mr-1 h-5 w-5 rounded-full p-0 text-center"
                >
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle>فلترة العروض</SheetTitle>
              <SheetDescription>
                حدد الفئات والخيارات لتصفية العروض المتاحة
              </SheetDescription>
            </SheetHeader>

            <div className="mt-6 space-y-6">
              {/* Categories */}
              <div className="space-y-4">
                <h3 className="font-medium">الفئات</h3>
                <div className="space-y-2">
                  <CheckboxFilter
                    title="الفئات"
                    options={allowedCategories}
                    prefix="category"
                    value={localFilters.categories.join(",")}
                    onChange={handleCategoryChange}
                  />
                  {/* {allowedCategories.map((cat) => (
                    <div key={cat.id} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={`category-${cat.id}`}
                        checked={localFilters.categories.includes(cat.id)}
                        onCheckedChange={(checked) => handleCategoryChange(cat.id, checked as boolean)}
                      />
                      <Label htmlFor={`category-${cat.id}`} className="mr-2">
                        {cat.category === "halls"
                          ? "قاعات"
                          : cat.category === "decor"
                            ? "ديكور"
                            : cat.category === "artists"
                              ? "فنانين"
                              : cat.category === "clothing"
                                ? "أزياء"
                                : cat.category === "photography"
                                  ? "تصوير"
                                  : cat.category}
                      </Label>
                    </div>
                  ))} */}
                </div>
              </div>

              {/* Additional Filters */}
              <div className="space-y-4">
                <h3 className="font-medium">خيارات إضافية</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Checkbox
                      id="featured"
                      checked={localFilters.featured}
                      onCheckedChange={(checked) =>
                        handleFeaturedChange(checked as boolean)
                      }
                    />
                    <Label htmlFor="featured" className="mr-2">
                      العروض المميزة فقط
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Checkbox
                      id="expiring"
                      checked={localFilters.expiringSoon}
                      onCheckedChange={(checked) =>
                        handleExpiringSoonChange(checked as boolean)
                      }
                    />
                    <Label htmlFor="expiring" className="mr-2">
                      العروض التي تنتهي قريباً
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            <SheetFooter className="mt-6 flex-row gap-2 sm:justify-end">
              <Button
                variant="outline"
                onClick={clearFilters}
                className="flex-1"
              >
                مسح الفلاتر
              </Button>
              <SheetClose asChild>
                <Button onClick={applyFilters} className="flex-1">
                  تطبيق
                </Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        {/* Sort Sheet - Mobile Only */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="sm:hidden">
              ترتيب
              <ChevronDown className="mr-2 h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[50vh]">
            <SheetHeader>
              <SheetTitle>ترتيب العروض</SheetTitle>
              <SheetDescription>اختر طريقة ترتيب العروض</SheetDescription>
            </SheetHeader>

            <div className="mt-6">
              <RadioGroup
                defaultValue={activeSort}
                onValueChange={(value) => onSortChange(value as SortOption)}
              >
                {sortOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2 space-x-reverse py-2"
                  >
                    <RadioGroupItem
                      value={option.value}
                      id={`sort-${option.value}`}
                    />
                    <Label htmlFor={`sort-${option.value}`} className="mr-2">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <SheetFooter className="mt-6">
              <SheetClose asChild>
                <Button className="w-full">تم</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
