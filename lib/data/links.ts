  import { SiWhatsapp } from "@icons-pack/react-simple-icons";
  import { Calendar, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

  export interface SocialLink {
    icon: React.ElementType;
    href: string;
    labelKey: string;
    descriptionKey: string;
    color: string;
  }

  export interface ContactInfo {
    icon: React.ElementType;
    href?: string;
    labelKey: string;
    descriptionKey: string;
    color: string;
  }

  export const socialLinks: SocialLink[] = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61578831236196&sk",
      labelKey: "facebook.label",
      descriptionKey: "facebook.description",
      color: "#1877F2",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/108250479",
      labelKey: "linkedin.label",
      descriptionKey: "linkedin.description",
      color: "#0A66C2",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/scripto.technology/",
      labelKey: "instagram.label",
      descriptionKey: "instagram.description",
      color: "#E1306C",
    },
    {
      icon: SiWhatsapp,
      href: "https://wa.me/963952391142",
      labelKey: "whatsapp.label",
      descriptionKey: "whatsapp.description",
      color: "#25D366",
    },
  ];


  export const contactInfo: ContactInfo[] = [
    {
      icon: Mail,
      href: "mailto:scripto.technology.yj@gmail.com",
      labelKey: "email.label",
      descriptionKey: "email.description",
      color: "#3B82F6", // blue-500
    },
    {
      icon: Phone,
      href: "tel:+963952391142",
      labelKey: "phone.label",
      descriptionKey: "phone.description",
      color: "#16A34A", // green-600
    },
    {
      icon: MapPin,
      labelKey: "location.label",
      descriptionKey: "location.description",
      color: "#DC2626", // red-600
    },
    {
      icon: Calendar,
      labelKey: "availability.label",
      descriptionKey: "availability.description",
      color: "#9333EA", // purple-600
    },
    {
      icon: Clock,
      labelKey: "response.label",
      descriptionKey: "response.description",
      color: "#EA580C", // orange-600
    },
  ];

