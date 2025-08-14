"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  MessageCircle,
  Instagram,
  Mail,
  Plane,
  Hotel,
  Heart,
  Shield,
  DollarSign,
  Users,
  Star,
  CheckCircle,
  Globe,
  Calendar,
} from "lucide-react";

export default function RecommendedPage() {
  const agencyName = "رحلات الأحلام";
  const phoneNumber = "+966 50 123 4567";
  const whatsappNumber = "966501234567";
  const instagramHandle = "@dreamtrips_sa";
  const email = "info@dreamtrips.sa";

  const services = [
    {
      icon: <Plane className="h-8 w-8 text-primary" />,
      title: "حجز الطيران",
      description: "حجز تذاكر الطيران بأفضل الأسعار لجميع الوجهات العالمية",
    },
    {
      icon: <Hotel className="h-8 w-8 text-primary" />,
      title: "حجز الفنادق",
      description: "حجز الفنادق والمنتجعات الفاخرة في أجمل الوجهات السياحية",
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "رحلات شهر العسل",
      description: "باقات رومانسية مخصصة للعرسان الجدد في أروع الوجهات",
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "استخراج التأشيرات",
      description: "مساعدة في استخراج التأشيرات لجميع الدول بسهولة ويسر",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "الرحلات المنظمة",
      description: "رحلات جماعية منظمة مع برامج سياحية متكاملة",
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "التخطيط المخصص",
      description: "تخطيط رحلات مخصصة حسب احتياجاتك وميزانيتك",
    },
  ];

  const whyRecommend = [
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "الاحترافية والثقة",
      description: "فريق محترف يتمتع بخبرة واسعة في مجال السفر والسياحة",
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-primary" />,
      title: "الصدق والشفافية",
      description: "تعامل صادق وشفاف في جميع الخدمات والأسعار",
    },
    {
      icon: <DollarSign className="h-6 w-6 text-primary" />,
      title: "أسعار تنافسية",
      description: "أفضل الأسعار في السوق مع ضمان جودة الخدمة",
    },
    {
      icon: <Star className="h-6 w-6 text-primary" />,
      title: "خدمة عملاء مميزة",
      description: "دعم على مدار الساعة لضمان راحتك أثناء الرحلة",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://placehold.co/1080x1920/png"
            alt="صورة خلفية للسفر"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/95" />
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="bg-accent text-accent-foreground mb-4">
              <Heart className="h-4 w-4 mr-2" />
              موصى به من لحظات
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              موصى به من قِبلنا
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              في <span className="font-bold text-primary">لحظات</span>، نفخر بأن
              نوصي بوكالة سفر موثوقة ساندتنا في بداية رحلتنا. إنهم شركاؤنا
              المفضلون لتنظيم رحلات شهر العسل والسفر للعرسان الجدد، ونثق بهم
              تماماً لتقديم أفضل الخدمات لعملائنا الكرام.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Agency Section */}
      <section className="py-16 bg-wedding-softGray">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              عن {agencyName}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              وكالة سفر متخصصة تقدم خدمات شاملة لجعل رحلتك تجربة لا تُنسى
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-md group">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="mb-4 inline-flex p-3 rounded-full bg-primary/10"
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Recommend Section */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا نوصي بهم؟
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              تجربتنا معهم أثبتت أنهم الخيار الأمثل لعملائنا الكرام
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {whyRecommend.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-6 bg-card rounded-lg border shadow-sm"
              >
                <div className="flex-shrink-0 p-2 rounded-full bg-primary/10">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-wedding-blush">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              تواصل مع {agencyName}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              ابدأ رحلة أحلامك الآن! تواصل معهم مباشرة للحصول على أفضل العروض
              والخدمات
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full transition-all duration-300 hover:shadow-md group">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">اتصل بنا</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {phoneNumber}
                  </p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    asChild
                  >
                    <a href={`tel:${phoneNumber}`}>اتصل الآن</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full transition-all duration-300 hover:shadow-md group">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex p-3 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-bold mb-2">واتساب</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    تواصل سريع ومباشر
                  </p>
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    asChild
                  >
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=مرحباً، أود الاستفسار عن خدماتكم`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      راسل على واتساب
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Instagram */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="h-full transition-all duration-300 hover:shadow-md group">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex p-3 rounded-full bg-pink-100 group-hover:bg-pink-200 transition-colors">
                    <Instagram className="h-6 w-6 text-pink-600" />
                  </div>
                  <h3 className="font-bold mb-2">إنستغرام</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {instagramHandle}
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-pink-600 text-pink-600 hover:bg-pink-50"
                    asChild
                  >
                    <a
                      href={`https://instagram.com/${instagramHandle.replace(
                        "@",
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      تابع على إنستغرام
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="h-full transition-all duration-300 hover:shadow-md group">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex p-3 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold mb-2">البريد الإلكتروني</h3>
                  <p className="text-muted-foreground text-sm mb-4">{email}</p>
                  <Button
                    variant="outline"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <a href={`mailto:${email}`}>أرسل إيميل</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-8 md:p-12 text-center">
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-6 w-6 text-accent fill-accent"
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl italic text-muted-foreground mb-6">
                    "تعاملنا مع {agencyName} كان استثنائياً منذ البداية. ساعدونا
                    في تنظيم رحلات شهر العسل لعملائنا بأفضل الأسعار وأعلى جودة
                    خدمة. نثق بهم تماماً ونوصي بهم بكل ثقة."
                  </blockquote>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-right">
                      <p className="font-bold">فريق لحظات</p>
                      <p className="text-sm text-muted-foreground">
                        منصة تنظيم الأفراح
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-wedding-softGray">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ابدأ رحلة أحلامك اليوم
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              لا تتردد في التواصل مع {agencyName} للحصول على أفضل العروض
              والخدمات. اذكر أنك قادم من لحظات للحصول على خصم خاص!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                asChild
              >
                <a
                  href={`https://wa.me/${whatsappNumber}?text=مرحباً، أنا قادم من منصة لحظات وأود الاستفسار عن خدماتكم`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  تواصل عبر واتساب
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
                asChild
              >
                <a href={`tel:${phoneNumber}`}>
                  <Phone className="h-5 w-5 mr-2" />
                  اتصل مباشرة
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
