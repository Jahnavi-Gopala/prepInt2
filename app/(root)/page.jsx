import React from "react";
import Navbar from "../../components/landing/Navbar";
import HeroSection from "../../components/landing/HeroSection";
import FeaturesSection from "../../components/landing/FeaturesSection";
import { Testimonials, CompanyLogos } from "../../components/landing/Testimonials";
import Footer, { CTASection } from "../../components/landing/Footer";
// import { prisma } from "../../lib/db";

import { auth } from "../../auth";

const Page = async () => {
    const session = await auth();

    return (
        <main className="min-h-screen bg-noise selection:bg-secondary/30">
            <Navbar session={session} />
            <HeroSection />
            <CompanyLogos />
            <FeaturesSection />
            <Testimonials />
            <CTASection />
            <Footer />
        </main>
    );
};

export default Page;
