"use client";

import { Search } from "lucide-react";
import { Button } from "../ui/button";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useSearch } from "@/context/search-context";
import { useRouter } from "next/navigation";
import { useQueryState } from "nuqs";

const serviceTypes = [
  { value: "all", label: "الكل" },
  { value: "plumbing", label: "السباكة" },
  { value: "cladding", label: "الكلادينج" },
  { value: "electricity", label: "الكهرباء" },
  { value: "painting", label: "الدهان" },
  { value: "maintenance", label: "الصيانة" },
];

const SearchNavbar = ({ className }: { className: string }) => {
  const [searchValue, setSearchValue] = useQueryState("name", {
    defaultValue: "",
  });
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { setInput, setSelect } = useSearch();

  const handleSubmit = () => {
    setSelect(selectedCategory);
    setInput(searchValue);
  };

  const router = useRouter();

  return (
    <form
      className={cn("flex items-center ", className)}
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
        // router.push(`/services?query=${selectedCategory}&name=${searchValue}`);
        const path =
          selectedCategory === "all"
            ? `/services?name=${searchValue}`
            : `/services/${selectedCategory}?name=${searchValue}`;
        router.push(path);
      }}
    >
      <Select
        onValueChange={(e) => setSelectedCategory(e)}
        defaultValue={"all"}
      >
        <SelectTrigger className="w-fit min-h-10">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {serviceTypes.map((type) => (
            <SelectItem key={type.value} value={type.value}>
              {type.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex flex-1 shadow-sm rounded-lg overflow-hidden border border-input h-10">
        <Input
          placeholder="ابحث عن خدماتك ..."
          className="border-0 shadow-none rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 h-full text-right"
          aria-label="بحث عن خدماتك"
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
            console.log(e.target.value);
          }}
          name="name"
          type="search"
        />
        <Button
          className="rounded-none px-6 h-full"
          size={"icon"}
          aria-label="تنفيذ البحث"
          type="submit"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
};

export default SearchNavbar;
