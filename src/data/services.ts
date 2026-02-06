import { Code, Layout, Smartphone, Globe, Cloud, Database, Shield, Cpu } from "lucide-react";

export const services = [
  {
    title: "Web Development",
    description: "Cutting-edge websites tailored to your brand using Next.js, React, and 3D interactions.",
    icon: Layout,
    color: "#3b82f6" // Blue
  },
  {
    title: "Software Development",
    description: "Scalable software solutions built with robust architecture and modern tech stacks.",
    icon: Code,
    color: "#10b981" // Emerald
  },
  {
    title: "IT Solutions",
    description: "Comprehensive IT strategy, consultancy, and system optimization for businesses.",
    icon: Database,
    color: "#8b5cf6" // Violet
  },
  {
    title: "Mobile Applications",
    description: "Performant cross-platform mobile apps for iOS and Android.",
    icon: Smartphone,
    color: "#f43f5e" // Rose
  }
];

export const allServices = [
    ...services,
    {
        title: "Cloud Services",
        description: "Secure and scalable cloud infrastructure setup and management.",
        icon: Cloud,
        color: "#06b6d4" // Cyan
    },
    {
        title: "Cyber Security",
        description: "Advanced protection for your digital assets and infrastructure.",
        icon: Shield,
        color: "#eab308" // Yellow
    },
    {
        title: "AI & Machine Learning",
        description: "Intelligent systems to automate and enhance your business processes.",
        icon: Cpu,
        color: "#ec4899" // Pink
    },
    {
        title: "Global Connectivity",
        description: "Connecting your business to the world with seamless network solutions.",
        icon: Globe,
        color: "#f97316" // Orange
    }
]
