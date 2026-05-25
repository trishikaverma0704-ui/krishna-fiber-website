"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Search, Filter, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const products = [
  {
    id: 1,
    name: "Premium Glass Fiber",
    description: "High-strength glass fiber for industrial applications. Perfect for automotive, construction, and marine industries.",
    price: "₹2,500/kg",
    category: "glass",
    rating: 4.8,
    reviews: 124,
    slug: "premium-glass-fiber",
    features: ["High tensile strength", "Corrosion resistant", "Lightweight"],
  },
  {
    id: 2,
    name: "Carbon Fiber Composite",
    description: "Lightweight yet durable carbon fiber materials. Ideal for aerospace, sports equipment, and luxury automotive.",
    price: "₹8,500/kg",
    category: "carbon",
    rating: 4.9,
    reviews: 89,
    slug: "carbon-fiber-composite",
    features: ["Ultra-lightweight", "Superior strength", "Heat resistant"],
  },
  {
    id: 3,
    name: "Natural Jute Fiber",
    description: "Eco-friendly natural fiber for sustainable solutions. Great for packaging, textiles, and green construction.",
    price: "₹450/kg",
    category: "natural",
    rating: 4.7,
    reviews: 156,
    slug: "natural-jute-fiber",
    features: ["100% biodegradable", "Sustainable", "Cost-effective"],
  },
  {
    id: 4,
    name: "Aramid Fiber",
    description: "High-performance synthetic fiber known for exceptional strength-to-weight ratio and heat resistance.",
    price: "₹12,000/kg",
    category: "synthetic",
    rating: 4.9,
    reviews: 67,
    slug: "aramid-fiber",
    features: ["Bulletproof applications", "Flame resistant", "Chemical resistant"],
  },
  {
    id: 5,
    name: "Basalt Fiber",
    description: "Volcanic rock-based fiber offering excellent thermal and chemical resistance at competitive prices.",
    price: "₹3,200/kg",
    category: "mineral",
    rating: 4.6,
    reviews: 98,
    slug: "basalt-fiber",
    features: ["Thermal stability", "Eco-friendly", "Non-toxic"],
  },
  {
    id: 6,
    name: "Hemp Fiber",
    description: "Sustainable plant-based fiber with remarkable durability and environmental benefits.",
    price: "₹600/kg",
    category: "natural",
    rating: 4.5,
    reviews: 112,
    slug: "hemp-fiber",
    features: ["Renewable resource", "Mold resistant", "UV resistant"],
  },
]

const categories = [
  { value: "all", label: "All Categories" },
  { value: "glass", label: "Glass Fiber" },
  { value: "carbon", label: "Carbon Fiber" },
  { value: "natural", label: "Natural Fiber" },
  { value: "synthetic", label: "Synthetic Fiber" },
  { value: "mineral", label: "Mineral Fiber" },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return parseFloat(a.price.replace(/[^0-9]/g, "")) - parseFloat(b.price.replace(/[^0-9]/g, ""))
      if (sortBy === "price-high") return parseFloat(b.price.replace(/[^0-9]/g, "")) - parseFloat(a.price.replace(/[^0-9]/g, ""))
      if (sortBy === "rating") return b.rating - a.rating
      return 0
    })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-primary text-sm font-medium tracking-wide uppercase">
              Our Products
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mt-4 mb-6">
              Premium Fiber Collection
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our comprehensive range of industrial fibers, each engineered 
              to deliver exceptional performance for your specific applications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b border-border sticky top-[73px] bg-background/95 backdrop-blur-md z-30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            <div className="flex gap-4 w-full md:w-auto">
              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48 bg-secondary/50 border-border">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-48 bg-secondary/50 border-border">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/products/${product.slug}`}>
                    <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl group overflow-hidden h-full">
                      <div className="aspect-[4/3] bg-secondary/50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-7xl font-serif font-bold text-primary/20">
                            {product.name.charAt(0)}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <div className="flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full">
                            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                            <span className="text-sm font-medium">{product.rating}</span>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                          <span className="text-lg font-semibold text-primary whitespace-nowrap">
                            {product.price}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {product.features.slice(0, 2).map((feature, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {product.reviews} reviews
                          </span>
                          <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                            View Details
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
              <Button
                variant="outline"
                className="mt-4 border-primary text-foreground hover:bg-primary/10"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Need a Custom Solution?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our team of experts can help you find or develop the perfect fiber material 
              for your specific industrial requirements.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
