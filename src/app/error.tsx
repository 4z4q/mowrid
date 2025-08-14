"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  RefreshCw,
  Home,
  AlertTriangle,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex items-center justify-center py-32">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated Error Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="inline-flex p-6 rounded-full bg-destructive/10 mb-4"
                >
                  <AlertTriangle className="h-16 w-16 text-destructive" />
                </motion.div>
              </div>
            </motion.div>

            {/* Error Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                عذراً، حدث خطأ غير متوقع
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                نعتذر عن هذا الإزعاج. حدث خطأ تقني مؤقت في النظام. يرجى المحاولة
                مرة أخرى أو التواصل معنا إذا استمرت المشكلة.
              </p>
            </motion.div>

            {/* Error Details (for development) */}
            {process.env.NODE_ENV === "development" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mb-8"
              >
                <Card className="bg-destructive/5 border-destructive/20">
                  <CardContent className="p-4">
                    <p className="text-sm text-destructive font-mono text-right">
                      {error.message}
                    </p>
                    {error.digest && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Error ID: {error.digest}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              <Button
                onClick={reset}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                حاول مرة أخرى
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
                asChild
              >
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  العودة للرئيسية
                </Link>
              </Button>
            </motion.div>

            {/* Help Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-wedding-softGray rounded-2xl p-6 md:p-8 mb-8"
            >
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-full bg-primary/10">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="text-center md:text-right flex-1">
                  <h3 className="font-bold mb-2">هل تحتاج إلى مساعدة؟</h3>
                  <p className="text-muted-foreground">
                    فريق الدعم الفني جاهز لمساعدتك. تواصل معنا وسنحل المشكلة في
                    أسرع وقت ممكن.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    asChild
                  >
                    <Link href="/contact">تواصل معنا</Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10"
                    asChild
                  >
                    <Link
                      href="https://wa.me/967780842038?text=مرحباً، أواجه مشكلة تقنية في الموقع"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      واتساب
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Additional Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <Button
                variant="ghost"
                className="text-primary hover:bg-primary/10"
                asChild
              >
                <Link href="/">
                  الرئيسية
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                className="text-primary hover:bg-primary/10"
                asChild
              >
                <Link href="/services">
                  تصفح الخدمات
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="text-primary hover:bg-primary/10"
                asChild
              >
                <Link href="/offers">
                  العروض والباقات
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
