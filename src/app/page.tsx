"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Leaf, ThumbsUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Portfolio",
          id: "#portfolio",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="E-Sienna Life"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Transform Your Outdoors into a Sanctuary"
      description="Premium landscaping and maintenance services dedicated to bringing your garden visions to life with precision and care."
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/colonnade-trees-cordoba-spain-sunny-day_181624-30921.jpg"
      imageAlt="Luxurious professional landscaping project"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Committed to Nature and Excellence"
      description={[
        "At E-Sienna Life, we view your outdoor space as an extension of your home. With years of experience, we provide tailored maintenance and design that harmonizes with your environment.",
        "Our team blends professional horticulture expertise with a keen eye for aesthetic detail, ensuring your property thrives in every season.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Expert Lawn Care",
          description: "Professional mowing, edging, and seasonal aeration for a thick, healthy lawn.",
          imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-male-gardener-pushing-modern-lawn-mower-while-walking-grass-view-handyman_7502-10570.jpg",
          imageAlt: "Lawn maintenance",
        },
        {
          title: "Custom Hardscaping",
          description: "Beautiful walkways, patios, and stone structures designed to elevate your living area.",
          imageSrc: "http://img.b2bpic.net/free-photo/path-way_74190-3770.jpg",
          imageAlt: "Hardscape design",
        },
        {
          title: "Garden Maintenance",
          description: "Detailed pruning, planting, and soil enrichment to nurture your flowerbeds.",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-male-female-gardener-pruning-watering-seedling-plants_23-2148165242.jpg",
          imageAlt: "Garden care",
        },
      ]}
      title="Services We Offer"
      description="Comprehensive care packages to ensure your property remains pristine throughout the year."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardThree
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Garden Renovation",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/white-umbrellas-seen-from-tree_1203-297.jpg",
        },
        {
          id: "p2",
          name: "Full Season Lawn Plan",
          price: "$150/mo",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-plants-wooden-surface_23-2148200418.jpg",
        },
        {
          id: "p3",
          name: "Stone Patio Design",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-empty-park-with-blooming-green-trees-walls_181624-19632.jpg",
        },
        {
          id: "p4",
          name: "Spring Garden Refresh",
          price: "$450",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-happy-couple-with-wheelbarrow_23-2148256654.jpg",
        },
        {
          id: "p5",
          name: "Irrigation Installation",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/man-watering-his-plants-his-garden-man-blue-shirt_1157-41444.jpg",
        },
        {
          id: "p6",
          name: "Outdoor Ambient Lighting",
          price: "$900",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-light-lamp-decoration_1339-7077.jpg",
        },
      ]}
      title="Our Project Highlights"
      description="Browse through our recent garden transformations and maintenance projects."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Gardens Managed",
          description: "Landscapes maintained with care",
          icon: Leaf,
        },
        {
          id: "m2",
          value: "12",
          title: "Years Experience",
          description: "Professional horticultural expertise",
          icon: Award,
        },
        {
          id: "m3",
          value: "98%",
          title: "Satisfied Clients",
          description: "Top-tier service ratings",
          icon: ThumbsUp,
        },
      ]}
      title="Why Clients Choose Us"
      description="Proven results that define our commitment to quality landscaping."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Excellent!",
          quote: "The landscaping team transformed my overgrown garden into a paradise.",
          name: "Sarah Miller",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/excited-joyful-beautiful-woman-gesturing-with-hand_74855-2753.jpg",
        },
        {
          id: "t2",
          title: "Reliable",
          quote: "Very professional and always on time for maintenance.",
          name: "Mark Jenkins",
          role: "Property Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-beautiful-blond-hair-gentle-smile-dressed-green-robe-with-belt-is-working-greenhouse_197531-12289.jpg",
        },
        {
          id: "t3",
          title: "Highly Recommend",
          quote: "Fantastic attention to detail during the patio construction.",
          name: "Linda Chen",
          role: "Client",
          imageSrc: "http://img.b2bpic.net/free-photo/young-male-student-working-computer-park_1303-16872.jpg",
        },
        {
          id: "t4",
          title: "Great Results",
          quote: "My lawn has never looked better since they started.",
          name: "David Rogers",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-modern-student-with-laptop-sitting-park_1262-6126.jpg",
        },
        {
          id: "t5",
          title: "Expert Service",
          quote: "Great communication and excellent horticulture advice.",
          name: "Emily Smith",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-giving-potted-plant-her-client_23-2147948332.jpg",
        },
      ]}
      title="Customer Stories"
      description="What our clients say about their experience with E-Sienna Life."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer quotes?",
          content: "Yes, we provide free onsite estimates for all landscaping projects.",
        },
        {
          id: "f2",
          title: "What service areas?",
          content: "We cover all major neighborhoods within the metro region.",
        },
        {
          id: "f3",
          title: "Is maintenance weekly?",
          content: "We offer weekly, bi-weekly, or custom maintenance schedules.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common questions about our landscaping services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's Talk"
      title="Start Your Landscape Transformation"
      description="Send us your details and we'll reach out to discuss your garden project."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="E-Sienna Life"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
