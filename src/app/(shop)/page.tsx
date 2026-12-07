import Button from "@/components/ui/button";
import Cards from "@/components/ui/cards";
import Carousel from "@/components/ui/carousel";
import Link from "next/link";
import prisma from "@/libs/prismaDB";
import Image from "next/image";
import ProductBanner from "@/components/banners/product-banner";

const LandingPage = async () => {
    const products = await prisma.product.findMany({
        select: {
            id: true,
            title: true,
            images: true,
            category: true,
            tags: true,
            price: true,
        },
        orderBy: { created_at: "desc" },
        take: 20,
    });

    const featuredProducts = products.filter((p) =>
        p.tags?.some((t) => t.toLowerCase().includes("featured"))
    );

    const heroUrl =
        "https://utfs.io/f/ffcca2f3-d293-4543-824a-aa752d3fd536_th.jpg";

    return (
        <section>
            {/* Hero */}
            <section className="max-w-[64rem] mx-auto h-[70vh] flex flex-col justify-center items-center text-center px-4">
                <p className="text-slate-400 mb-4">Authentic style. Fair prices. Direct from sellers.</p>
                <div className="flex flex-col items-center justify-center gap-2">
                    <div className="text-5xl md:text-6xl font-koulen flex flex-wrap items-center justify-center gap-2">
                        <h1 className="leading-tight">UPGRADE YOUR STYLE</h1>
                        <div className="w-[180px] h-[56px] bg-pink-300 rounded-full relative overflow-hidden">
                            <Image
                                src={heroUrl}
                                alt="Sneaker"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="text-5xl md:text-6xl font-koulen flex flex-wrap items-center justify-center gap-2">
                        <h1>WITH TRENDY</h1>
                        <div className="w-[180px] h-[56px] bg-pink-300 rounded-full relative overflow-hidden">
                            <Image
                                src={heroUrl}
                                alt="Sneaker"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span>& AFFORDABLE</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-koulen mt-2">SNEAKERS & MORE</h1>
                </div>

                <div className="flex gap-4 mt-8">
                    <Button className="border">
                        <Link href="/dashboard/billing">Sell on Sneekshop</Link>
                    </Button>
                    <Button className="bg-red-600 text-white">
                        <Link href="/products">Shop Now</Link>
                    </Button>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="h-[600px] bg-[#232323] mt-8">
                <div className="container py-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-koulen text-3xl">NEW ARRIVALS</h2>
                            <p className="text-slate-400">Fresh drops from independent sellers.</p>
                        </div>
                        <Link href="/products" className="font-koulen flex items-center gap-2">
                            View all
                        </Link>
                    </div>
                    <Carousel items={products} />
                </div>
            </section>

            {/* Banner */}
            <section className="h-[300px] mt-16 container">
                <div className="bg-slate-500 w-full h-full rounded-md overflow-hidden">
                    <ProductBanner />
                </div>
            </section>

            {/* Featured Products */}
            <section className="container py-8 mt-16">
                <h2 className="text-3xl font-koulen">FEATURED PRODUCTS</h2>
                <p className="text-slate-400 mb-6">Hand-picked favorites right now.</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {featuredProducts.length > 0
                        ? featuredProducts.slice(0, 8).map((product) => (
                            <Cards key={product.id} item={product} />
                        ))
                        : products.slice(0, 4).map((product) => (
                            <Cards key={product.id} item={product} />
                        ))}
                </div>

                <div className="flex justify-end mt-6">
                    <Link href="/products" className="font-koulen">
                        View all →
                    </Link>
                </div>
            </section>

            {/* Featured Sellers placeholder cleaned */}
            <section className="container py-8 my-16">
                <h2 className="text-3xl font-koulen">FEATURED SELLERS</h2>
                <p className="text-slate-400 mb-6">
                    Independent stores bringing unique styles.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="h-24 bg-slate-800 rounded-md flex items-center justify-center text-slate-500"
                        >
                            Seller {i}
                        </div>
                    ))}
                </div>
            </section>
        </section>
    );
};

export default LandingPage;
