"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"
import {
  ArrowLeft,
  Star,
  Check,
  Truck,
  Shield,
  Award,
  MessageSquare,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const productsData: Record<string, {
  id: number
  name: string
  description: string
  longDescription: string
  price: string
  pricePerUnit: string
  category: string
  rating: number
  reviews: Review[]
  features: string[]
  specifications: Record<string, string>
  applications: string[]
}> = {
  "premium-glass-fiber": {
    id: 1,
    name: "Premium Glass Fiber",
    description: "High-strength glass fiber for industrial applications",
    longDescription: "Our Premium Glass Fiber is manufactured using advanced E-glass technology, offering exceptional mechanical properties and thermal stability. This versatile material is ideal for a wide range of industrial applications where strength, durability, and cost-effectiveness are paramount.",
    price: "₹2,500/kg",
    pricePerUnit: "Minimum order: 100kg",
    category: "Glass Fiber",
    rating: 4.8,
    reviews: [],
    features: [
      "High tensile strength up to 3.45 GPa",
      "Excellent corrosion resistance",
      "Superior electrical insulation",
      "Lightweight construction",
      "Thermal stability up to 350°C",
      "UV resistant coating available",
    ],
    specifications: {
      "Fiber Diameter": "9-13 μm",
      "Tensile Strength": "3.45 GPa",
      "Elastic Modulus": "72 GPa",
      "Density": "2.54 g/cm³",
      "Thermal Expansion": "5.4 × 10⁻⁶/°C",
      "Moisture Absorption": "< 0.1%",
    },
    applications: [
      "Automotive body panels",
      "Wind turbine blades",
      "Marine hulls",
      "Building insulation",
      "Sports equipment",
      "Electrical components",
    ],
  },
  "carbon-fiber-composite": {
    id: 2,
    name: "Carbon Fiber Composite",
    description: "Lightweight yet durable carbon fiber materials",
    longDescription: "Our Carbon Fiber Composite represents the pinnacle of advanced materials engineering. Combining exceptional strength-to-weight ratio with superior fatigue resistance, this premium material is the choice of leading aerospace, automotive, and sporting goods manufacturers worldwide.",
    price: "₹8,500/kg",
    pricePerUnit: "Minimum order: 50kg",
    category: "Carbon Fiber",
    rating: 4.9,
    reviews: [],
    features: [
      "Ultra-high tensile strength",
      "Exceptional stiffness-to-weight ratio",
      "Superior fatigue resistance",
      "Low thermal expansion",
      "Excellent damping properties",
      "Corrosion immune",
    ],
    specifications: {
      "Fiber Diameter": "5-7 μm",
      "Tensile Strength": "4.9 GPa",
      "Elastic Modulus": "230 GPa",
      "Density": "1.75 g/cm³",
      "Thermal Expansion": "-0.5 × 10⁻⁶/°C",
      "Carbon Content": "> 95%",
    },
    applications: [
      "Aerospace structures",
      "Formula 1 components",
      "Luxury vehicle bodies",
      "High-end bicycles",
      "Prosthetic limbs",
      "Satellite components",
    ],
  },
  "natural-jute-fiber": {
    id: 3,
    name: "Natural Jute Fiber",
    description: "Eco-friendly natural fiber for sustainable solutions",
    longDescription: "Our Natural Jute Fiber is sourced from sustainable farms and processed using environmentally friendly methods. This biodegradable fiber offers an excellent combination of strength, versatility, and ecological responsibility, making it perfect for green construction and sustainable packaging solutions.",
    price: "₹450/kg",
    pricePerUnit: "Minimum order: 500kg",
    category: "Natural Fiber",
    rating: 4.7,
    reviews: [],
    features: [
      "100% biodegradable",
      "Renewable and sustainable",
      "Excellent moisture absorption",
      "Natural antimicrobial properties",
      "Low carbon footprint",
      "Cost-effective solution",
    ],
    specifications: {
      "Fiber Length": "1-4 meters",
      "Tensile Strength": "393-773 MPa",
      "Elastic Modulus": "13-26.5 GPa",
      "Density": "1.3-1.45 g/cm³",
      "Moisture Regain": "12-14%",
      "Elongation at Break": "1.5-1.8%",
    },
    applications: [
      "Eco-friendly packaging",
      "Green construction materials",
      "Textile manufacturing",
      "Geotextiles",
      "Automotive interiors",
      "Furniture manufacturing",
    ],
  },
  "aramid-fiber": {
    id: 4,
    name: "Aramid Fiber",
    description: "High-performance synthetic fiber with exceptional strength",
    longDescription: "Our Aramid Fiber delivers unmatched performance in extreme conditions. Known for its exceptional strength-to-weight ratio and heat resistance, this synthetic fiber is the material of choice for ballistic protection, aerospace applications, and high-temperature industrial processes.",
    price: "₹12,000/kg",
    pricePerUnit: "Minimum order: 25kg",
    category: "Synthetic Fiber",
    rating: 4.9,
    reviews: [],
    features: [
      "Exceptional cut resistance",
      "Flame resistant",
      "High chemical resistance",
      "Excellent impact absorption",
      "Stable at high temperatures",
      "Low elongation",
    ],
    specifications: {
      "Fiber Diameter": "12 μm",
      "Tensile Strength": "3.6 GPa",
      "Elastic Modulus": "112 GPa",
      "Density": "1.44 g/cm³",
      "Decomposition Temp": "500°C",
      "LOI": "29%",
    },
    applications: [
      "Bulletproof vests",
      "Aerospace components",
      "Fire-resistant clothing",
      "Reinforced tires",
      "Optical fiber cables",
      "Cut-resistant gloves",
    ],
  },
  "basalt-fiber": {
    id: 5,
    name: "Basalt Fiber",
    description: "Volcanic rock-based fiber with excellent properties",
    longDescription: "Our Basalt Fiber is produced from volcanic basalt rock, offering a unique combination of thermal stability, chemical resistance, and mechanical strength. This eco-friendly alternative to glass fiber provides superior performance in demanding thermal and chemical environments.",
    price: "₹3,200/kg",
    pricePerUnit: "Minimum order: 100kg",
    category: "Mineral Fiber",
    rating: 4.6,
    reviews: [],
    features: [
      "Excellent thermal stability",
      "Superior chemical resistance",
      "Non-toxic and eco-friendly",
      "No carcinogenic risk",
      "Fire resistant",
      "Sound insulation properties",
    ],
    specifications: {
      "Fiber Diameter": "9-13 μm",
      "Tensile Strength": "4.84 GPa",
      "Elastic Modulus": "89 GPa",
      "Density": "2.75 g/cm³",
      "Working Temp Range": "-260 to +700°C",
      "Thermal Conductivity": "0.031-0.038 W/mK",
    },
    applications: [
      "High-temp insulation",
      "Chemical storage tanks",
      "Construction reinforcement",
      "Automotive components",
      "Wind energy",
      "Fire barriers",
    ],
  },
  "hemp-fiber": {
    id: 6,
    name: "Hemp Fiber",
    description: "Sustainable plant-based fiber with excellent durability",
    longDescription: "Our Hemp Fiber represents the future of sustainable materials. Grown without pesticides and requiring minimal water, hemp fiber offers remarkable durability and natural resistance to mold, UV damage, and pests. Perfect for eco-conscious manufacturers seeking to reduce their environmental impact.",
    price: "₹600/kg",
    pricePerUnit: "Minimum order: 200kg",
    category: "Natural Fiber",
    rating: 4.5,
    reviews: [],
    features: [
      "Renewable resource",
      "Natural mold resistance",
      "UV resistant",
      "Breathable material",
      "Antibacterial properties",
      "Carbon negative production",
    ],
    specifications: {
      "Fiber Length": "1-2.5 meters",
      "Tensile Strength": "550-900 MPa",
      "Elastic Modulus": "70 GPa",
      "Density": "1.48 g/cm³",
      "Moisture Regain": "8-12%",
      "Elongation at Break": "1.6%",
    },
    applications: [
      "Sustainable textiles",
      "Bio-composites",
      "Paper production",
      "Building materials",
      "Automotive panels",
      "Rope and cordage",
    ],
  },
}

// Initial reviews that will be shared across products
const initialReviews: Review[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    company: "AutoTech Industries",
    rating: 5,
    date: "2024-02-15",
    text: "Excellent quality fiber with consistent performance. The technical support team was very helpful in selecting the right grade for our application. Highly recommended!",
  },
  {
    id: 2,
    name: "Priya Sharma",
    company: "GreenBuild Construction",
    rating: 5,
    date: "2024-02-10",
    text: "We have been using Krishna Fiber products for over 3 years now. The quality has always been consistent and delivery is always on time. Great partner for our business.",
  },
  {
    id: 3,
    name: "Amit Patel",
    company: "AeroSpace Solutions",
    rating: 4,
    date: "2024-01-28",
    text: "Good product quality and reasonable pricing. The customer service could be a bit faster, but overall a reliable supplier for our industrial needs.",
  },
]

interface Review {
  id: number
  name: string
  company: string
  rating: number
  date: string
  text: string
}

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const product = productsData[slug]

  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [newReview, setNewReview] = useState({
    name: "",
    company: "",
    rating: 5,
    text: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16 text-center">
          <h1 className="text-2xl font-semibold text-foreground">Product not found</h1>
          <Link href="/products">
            <Button className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground">
              Back to Products
            </Button>
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      const review: Review = {
        id: reviews.length + 1,
        name: newReview.name,
        company: newReview.company,
        rating: newReview.rating,
        date: new Date().toISOString().split("T")[0],
        text: newReview.text,
      }

      setReviews([review, ...reviews])
      setNewReview({ name: "", company: "", rating: 5, text: "" })
      setIsSubmitting(false)
      setShowSuccess(true)

      setTimeout(() => setShowSuccess(false), 3000)
    }, 1000)
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : product.rating.toString()

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4 bg-secondary/30">
        <div className="container mx-auto px-6">
          <Link
            href="/products"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </div>
      </section>

      {/* Product Hero */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-square bg-card rounded-2xl overflow-hidden border border-border relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[200px] font-serif font-bold text-primary/10">
                    {product.name.charAt(0)}
                  </span>
                </div>
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(Number(averageRating))
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground">{averageRating}</span>
                <span className="text-muted-foreground">({reviews.length} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-primary mb-1">{product.price}</div>
                <div className="text-sm text-muted-foreground">{product.pricePerUnit}</div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.longDescription}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
                >
                  Request Quote
                </Button>
                <Link href="/contact" className="flex-1">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-foreground hover:bg-primary/10 w-full"
                  >
                    Contact Sales
                  </Button>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                <div className="text-center">
                  <Truck className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground">Free Shipping</div>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground">Quality Assured</div>
                </div>
                <div className="text-center">
                  <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground">ISO Certified</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Technical Specifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="divide-y divide-border">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-3">
                        <span className="text-muted-foreground">{key}</span>
                        <span className="font-medium text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Applications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {product.applications.map((app, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{app}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="h-6 w-6 text-primary" />
              <h2 className="font-serif text-3xl font-bold text-foreground">Customer Reviews</h2>
            </div>
            <p className="text-muted-foreground">
              See what our customers say about this product
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Review Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card border-border sticky top-32">
                <CardHeader>
                  <CardTitle className="text-xl">Write a Review</CardTitle>
                </CardHeader>
                <CardContent>
                  {showSuccess && (
                    <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 text-sm">
                      Thank you! Your review has been submitted.
                    </div>
                  )}
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">
                        Your Name
                      </label>
                      <Input
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        placeholder="John Doe"
                        className="bg-secondary/50 border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">
                        Company
                      </label>
                      <Input
                        required
                        value={newReview.company}
                        onChange={(e) => setNewReview({ ...newReview, company: e.target.value })}
                        placeholder="Company Name"
                        className="bg-secondary/50 border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">
                        Rating
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewReview({ ...newReview, rating: star })}
                            className="focus:outline-none"
                          >
                            <Star
                              className={`h-6 w-6 transition-colors ${
                                star <= newReview.rating
                                  ? "fill-primary text-primary"
                                  : "text-muted-foreground hover:text-primary"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">
                        Your Review
                      </label>
                      <Textarea
                        required
                        value={newReview.text}
                        onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                        placeholder="Share your experience with this product..."
                        rows={4}
                        className="bg-secondary/50 border-border resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Review"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <User className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                            <div>
                              <h4 className="font-semibold text-foreground">{review.name}</h4>
                              <p className="text-sm text-muted-foreground">{review.company}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? "fill-primary text-primary"
                                        : "text-muted-foreground"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">{review.date}</span>
                            </div>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">{review.text}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
