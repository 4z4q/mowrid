"use client";

import { logoutUser } from "@/utils/auth";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
import { useState } from "react";

const Logout = () => {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      variant="outline"
      className="flex gap-2 items-center text-sm w-full"
      onClick={async () => {
        setLoading(true);
        await logoutUser();
        setLoading(false);
      }}
      disabled={loading}
    >
      {loading ? "جاري تسجيل الخروج..." : "تسجيل الخروج"}
      <LogOut size={16} />
    </Button>
  );
};

export default Logout;
