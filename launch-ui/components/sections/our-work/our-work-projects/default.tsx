"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Users, MoreVertical } from "lucide-react";

import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface ProjectType {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  description: string;
  stat: { value: string; label: string };
  link?: string;
}

export default function Portfolio() {
  
  const projects: ProjectType[] = [
  {
    id: "1",
    title: "AI-Powered Healthcare Diagnosis System",
    category: "AI-Driven Process Automation",
    imageSrc: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop",
    description: "AI system analyzing medical images to detect early disease signs with 94% accuracy.",
    stat: { value: "94%", label: "Detection accuracy" },
  },
  {
    id: "2",
    title: "AI Customer Support Bot That Handles 85% of Queries",
    category: "AI-Driven Process Automation",
    imageSrc: "https://botphonic.ai/wp-content/uploads/2025/06/Customer-Support-Botphonic.webp",
    description: "AI support system trained on product catalogue and policies, cutting 48-hour response times.",
    stat: { value: "85%", label: "Queries automated" },
  },
  {
    id: "3",
    title: "Sales Forecasting AI - 91% Revenue Prediction Accuracy",
    category: "Custom Software Development",
    imageSrc: "https://www.oracle.com/a/ocom/img/rc24-a-day-in-the-life-smarter-demand-planning-with-ai-and-ml.jpg",
    description: "XGBoost model predicting B2B deal close probability and timing with 91% accuracy.",
    stat: { value: "91%", label: "Forecast accuracy" },
  },
  {
    id: "4",
    title: "Legal Contract AI - Review in 90 Seconds, Not 3 Hours",
    category: "AI-Driven Process Automation",
    imageSrc: "https://imgproxy.divecdn.com/0zMmA5e92XS8JDbLepXA2e3F7UFUeWVCyajQq_qFqLI/g:ce/rs:fill:1200:675:1/Z3M6Ly9kaXZlc2l0ZS1zdG9yYWdlL2RpdmVpbWFnZS9HZXR0eUltYWdlcy0xNjUyMDA2MDE4LmpwZw==.webp",
    description: "RAG pipeline using Claude API to extract and flag contract risks in 90 seconds.",
    stat: { value: "90s", label: "Per contract review" },
  },
  {
    id: "5",
    title: "AI Lead Scoring Engine - Tripled Conversion Rate for Lending Startup",
    category: "AI-Driven Process Automation",
    imageSrc: "https://cdn.prod.website-files.com/660f38f06a23cf2d2fb65170/6906bf2cdff94499032f2655_6906a2919cea6427b3143c2f-1762048512667.jpeg",
    description: "ML scoring model ranking fintech leads by conversion probability via real-time CRM API.",
    stat: { value: "3x", label: "Conversion rate" },
  },
  {
    id: "6",
    title: "WhatsApp AI Assistant - Books, Qualifies & Follows Up",
    category: "AI-Driven Process Automation",
    imageSrc: "https://s.yimg.com/ny/api/res/1.2/rsTp81K1MU9Objj.BYgzTg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD02OTQ-/https://s.yimg.com/os/creatr-uploaded-images/2025-08/1b61dea0-8370-11f0-97fe-de0d6d3f8f74",
    description: "GPT-4o assistant qualifying leads, booking calls, and following up autonomously.",
    stat: { value: "4h+", label: "Saved daily per founder" },
  },
  {
    id: "7",
    title: "Inventory Vision AI - Real-Time Stock Counting, Zero Manual Work",
    category: "AI-Driven Process Automation",
    imageSrc: "https://imagevision.ai/wp-content/uploads/2025/10/Automated-Package-Counting-Using-Vision-AI-for-High-Volume-Facilities_Website.jpg",
    description: "YOLO v8 and OpenCV system tracking warehouse inventory in real time with 96% accuracy.",
    stat: { value: "96%", label: "Counting accuracy" },
  },
  {
    id: "8",
    title: "Invoice Intelligence - Automated Data Extraction from PDFs Daily",
    category: "Custom Software Development",
    imageSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToJIu6fbsPhhgNdjGiV0wovsJ1nApW68WPXA&s",
    description: "Document AI pipeline extracting and validating supplier invoices into ERP in seconds.",
    stat: { value: "500+", label: "Invoices processed daily" },
  },
  {
    id: "9",
    title: "AI Onboarding System - Personalised User Journey",
    category: "AI-Driven Process Automation",
    imageSrc: "https://epaouydin3q.exactdn.com/wp-content/uploads/2025/07/AI-Sales-Onboarding.jpeg?strip=all&lossy=1&ssl=1&fit=866,494",
    description: "LLM onboarding system sending personalised emails and messages based on user behaviour.",
    stat: { value: "0", label: "Manual onboarding emails" },
  },
  {
    id: "10",
    title: "Review Intelligence AI - Auto-Respond, Detect Angry Customers",
    category: "Custom Software Development",
    imageSrc: "https://estyn.gov.wales/app/uploads/2025/01/iStock-2163352306.jpg",
    description: "NLP model classifying reviews, auto-responding to positives, negatives within 2 minutes.",
    stat: { value: "<2min", label: "Negative response time" },
  },
  {
    id: "11",
    title: "AI Demand Forecasting - Predicts Next 30-Day Inventory Needs",
    category: "AI-Driven Process Automation",
    imageSrc: "https://www.toolsgroup.com/wp-content/uploads/2025/03/AI-Powered-Demand-Forecasting-Transforms-New-Product-Introductions-COVER.jpg",
    description: "Time-series ML model forecasting per-SKU demand for 30 days with seasonality.",
    stat: { value: "30-day", label: "Forecast horizon" },
  },
  {
    id: "12",
    title: "Dynamic Pricing AI - Real-Time Price Optimisation",
    category: "AI-Driven Process Automation",
    imageSrc: "https://linksture.b-cdn.net/wp-content/uploads/2025/09/real-world-examples-of-ai-dynamic-pricing.jpg",
    description: "ML pricing engine recommending per-SKU prices using demand, competitors, and inventory.",
    stat: { value: "Real-time", label: "Price optimisation" },
  },
  {
    id: "13",
    title: "AI Business Intelligence - Automated Weekly Reports",
    category: "AI-Driven Process Automation",
    imageSrc: "https://conversight.ai/wp-content/uploads/2023/11/Updated-Resource-Covers-31-1024x536.png",
    description: "AI pipeline pulling data from 8 sources and auto-writing investor-ready weekly reports.",
    stat: { value: "8", label: "Data sources connected" },
  },
  {
    id: "14",
    title: "AI-Powered Healthcare Report System",
    category: "AI-Driven Process Automation",
    imageSrc: "https://www.miquido.com/wp-content/uploads/2024/10/header-Exploring-the%E2%80%A8different-types-of-healthcare-software-1920x1280.jpg",
    description: "AI system analyzing medical images to detect early disease signs with 94% accuracy.",
    stat: { value: "94%", label: "Detection accuracy" },
  },
  {
    id: "15",
    title: "Smart IoT Based Agriculture Monitoring",
    category: "AI-Driven Process Automation",
    imageSrc: "https://ubidots.com/blog/content/images/2021/12/iot-in-agriculture.jpg",
    description: "IoT system monitoring soil moisture, temperature, and humidity to automate crop irrigation.",
    stat: { value: "24/7", label: "Field monitoring" },
  },
  {
    id: "16",
    title: "Secure Blockchain-Based E-Voting System",
    category: "Custom Software Development",
    imageSrc: "https://scwcontent.affino.com/AcuCustom/Sitename/DAM/019/Digital_voting_AdobeStock_112206242_1.jpg",
    description: "Blockchain voting platform preventing fraud while ensuring voter anonymity.",
    stat: { value: "0", label: "Tamper incidents" },
  },
  {
    id: "17",
    title: "EdTech Platform for Competitive Exams",
    category: "Custom Software Development",
    imageSrc: "https://www.digitalclassworld.com/blog/wp-content/uploads/2021/04/teach-online-classes-from-home.jpg",
    description: "Learning platform with live classes, mock tests, and performance analytics for exam prep.",
    stat: { value: "Live", label: "Classes and mock tests" },
  },
  {
    id: "18",
    title: "AI-Powered Hiring Recruitment SaaS",
    category: "AI-Driven Process Automation",
    imageSrc: "https://webcdn.ringover.com/img/big/recruiting%20software-7fcb6.png",
    description: "AI platform screening resumes, conducting interviews, and ranking candidates by job fit.",
    stat: { value: "80%", label: "Screening automated" },
  },
  {
    id: "19",
    title: "Deep Learning for Early Cancer Detection",
    category: "Custom Software Development",
    imageSrc: "https://junctionroadfp.com/wp-content/uploads/2023/10/shutterstock_764506135.jpg",
    description: "Deep learning architecture detecting cancerous cells from biopsy images with 97% accuracy.",
    stat: { value: "97%", label: "Detection accuracy" },
  },
];

  return (
    <Section className="bg-white py-16 md:py-20">
      <div className="max-w-container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div className="max-w-6xl">
            <h2 className="text-2xl md:text-3xl mb-3">AI Agents That Automate And Accelerate Growth</h2>
            <p className="text-black">
              Every project we deliver has the same 6-layer architecture. This is what makes our systems production-grade, not just demos.
            </p>
          </div>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-12">
          {projects.map((project) => (
            <div key={project.id} className="w-full bg-white dark:bg-slate-800 rounded-sm shadow-lg p-4 group overflow-hidden ">
         
            <div className="w-full h-48 overflow-hidden">
                <img
                    src={project.imageSrc}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120"
                    loading="lazy"
                />
            </div>

                {/* Category - Now above title */}
                <span className={cn(
                "inline-block text-xs text-primary font-medium px-3 rounded-full mt-4",
                )}>
                {project.category}
                </span>

                {/* Project Title */}
                <h2 className="font-normal dark:text-[#abc2d3] text-xl py-2 px-3">
                {project.title}
                </h2>

              {/* Project Description */}
              <div className="px-3 pb-2 flex items-baseline gap-2">
                <p className="text-2xl font-md text-foreground leading-none">
                  {project.stat.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {project.stat.label}
                </p>
              </div>

              {/* Footer with Client and Link */}
              {/* <div className="w-full flex items-center justify-between mt-4 px-3">
                <Link 
                  href={`/portfolio/${project.id}`}
                  className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
                >
                  View Details
                  <ArrowRight className="w-3 h-3" />
                </Link>                
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}