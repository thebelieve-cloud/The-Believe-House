import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// โครงหน้าเอกสารทางกฎหมาย (นโยบายความเป็นส่วนตัว / ข้อกำหนดและเงื่อนไข)
export default function LegalPage({
    title,
    updated,
    children,
}: {
    title: string;
    updated: string;
    children: ReactNode;
}) {
    return (
        <main className="min-h-screen bg-white flex flex-col pt-20">
            <Navbar />
            <section className="flex-grow py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-12 max-w-3xl">
                    <nav aria-label="breadcrumb" className="text-sm text-gray-500 mb-6 mt-6">
                        <Link href="/" className="hover:text-primary">หน้าแรก</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-700">{title}</span>
                    </nav>
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">{title}</h1>
                    <p className="text-sm text-gray-500 mb-10">มีผลตั้งแต่ {updated}</p>
                    <div className="article-content">{children}</div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
