import axios from "axios"
import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { LOCAL_SHOWCASE } from "../data/localShowcaseProducts"
import PageSearch from "./PageSearch"

const REMOTE_IMG = "https://arthurhiggs.alwaysdata.net/static/images/"

function photoSrc(product) {
    const ph = product.product_photo || ""
    if (ph.startsWith("http") || ph.startsWith("images/")) return ph
    return REMOTE_IMG + ph
}

function categoryFromProduct(product) {
    const t = String(product.category || product.product_category || product.type || product.product_name || "").toLowerCase()
    if (t.includes("boot")) return "boots"
    if (t.includes("ball")) return "balls"
    if (t.includes("goal") || t.includes("glove") || t.includes("keeper")) return "goalkeeper"
    return "jersey"
}

function matchesSearch(product, query) {
    if (!query) return true
    const q = query.trim().toLowerCase()
    const name = String(product.product_name || "").toLowerCase()
    const desc = String(product.product_description || "").toLowerCase()
    return name.includes(q) || desc.includes(q)
}

function priceValue(product) {
    const raw = String(product.product_cost ?? "").replace(/,/g, "")
    const numeric = Number(raw)
    return Number.isFinite(numeric) ? numeric : 0
}

const CategoryProducts = ({ categoryKey, title }) => {
    const navigate = useNavigate()
    const [fromApi, setFromApi] = useState([])
    const [loading, setLoading] = useState("")
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [sortBy, setSortBy] = useState("none")
    const [cart, setCart] = useState([])
    const [visibleCount, setVisibleCount] = useState(8)

    useEffect(() => {
        let cancelled = false
        const load = async () => {
            setLoading("Please wait...")
            try {
                const res = await axios.get("https://arthurhiggs.alwaysdata.net/api/getproducts")
                if (!cancelled) setFromApi(res.data)
            } catch (e) {
                if (!cancelled) setError(e.message)
            } finally {
                if (!cancelled) setLoading("")
            }
        }
        load()
        return () => {
            cancelled = true
        }
    }, [])

    useEffect(() => {
        setVisibleCount(8)
    }, [categoryKey])

    const locals = LOCAL_SHOWCASE[categoryKey] || []
    const localsFiltered = locals.filter((p) => matchesSearch(p, search))

    const apiInCategory = fromApi.filter((p) => categoryFromProduct(p) === categoryKey)
    const apiFiltered = apiInCategory.filter((p) => matchesSearch(p, search))

    const combinedFiltered = [...localsFiltered, ...apiFiltered]
    const sortedProducts = [...combinedFiltered].sort((a, b) => {
        if (sortBy === "high") return priceValue(b) - priceValue(a)
        if (sortBy === "low") return priceValue(a) - priceValue(b)
        return 0
    })
    const shownProducts = sortedProducts.slice(0, visibleCount)
    const showSeeMore = sortedProducts.length > visibleCount

    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.product_id === product.product_id && item.product_name === product.product_name)
            if (existing) {
                return prev.map((item) =>
                    item.product_id === product.product_id && item.product_name === product.product_name
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            }
            return [...prev, { ...product, qty: 1 }]
        })
    }

    const purchaseCart = () => {
        if (!cart.length) return
        navigate("/makepayment", {
            state: {
                singleproduct: cart[0],
                cartItems: cart,
            },
        })
    }

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
    const cartTotal = cart.reduce((sum, item) => sum + priceValue(item) * item.qty, 0)

    const renderCard = (product, index) => (
        <div className="col-md-3 col-6 mb-4" key={`${product.product_id || "p"}-${product.product_name}-${index}`}>
            <div className="card shadow h-100 product-card modern-product-card">
                <img src={photoSrc(product)} alt={product.product_name} className="w-100 product-image" />
                <div className="card-body d-flex flex-column text-start">
                    <h2 className="text-light product-title">{product.product_name}</h2>
                    <p className="product-description">{product.product_description}</p>
                    <b className="text-danger d-block mb-2 mt-auto">KSH {product.product_cost}</b>
                    <button
                        type="button"
                        className="btn btn-outline-light w-100 mt-auto purchase-btn"
                        onClick={() => navigate("/makepayment", { state: { singleproduct: product } })}
                    >
                        Purchase Now
                    </button>
                    <button type="button" className="btn btn-danger w-100 mt-2" onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )

    const empty = !loading && !error && sortedProducts.length === 0

    return (
        <div className="row home-page">
            <section className="col-12 category-page-head">
                <h1 className="overview-title">{title}</h1>
                <p className="overview-text">Browse {title.toLowerCase()} from AKFOOTBALLVAULT.</p>
                <PageSearch
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setVisibleCount(8)
                    }}
                    placeholder="Search in this category..."
                    wrapClassName="category-search-wrap"
                    inputClassName="category-search-input"
                />
                <div className="category-tools-row">
                    <div className="category-sort-wrap">
                        <label htmlFor={`sort-${categoryKey}`}>Sort by price:</label>
                        <select id={`sort-${categoryKey}`} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="none">Default</option>
                            <option value="high">Highest price</option>
                            <option value="low">Lowest price</option>
                        </select>
                    </div>
                    <div className="category-cart-summary">
                        <img
                            src="https://img.icons8.com/fluency/48/shopping-cart-loaded.png"
                            alt="Cart"
                            className="category-cart-image"
                            loading="lazy"
                        />
                        <strong>Cart: {cartCount} item(s)</strong>
                        <span>KSH {cartTotal.toLocaleString()}</span>
                        <button type="button" className="category-cart-buy-btn" onClick={purchaseCart} disabled={!cartCount}>
                            Purchase Cart
                        </button>
                    </div>
                </div>
            </section>

            <h2 className="col-12 text-warning">{loading}</h2>
            <h2 className="col-12 text-danger">{error}</h2>

            {shownProducts.map(renderCard)}

            {!loading && !error && showSeeMore && (
                <div className="col-12 text-center mt-2 mb-4">
                    <button type="button" className="btn-see-more" onClick={() => setVisibleCount((n) => n + 8)}>
                        See more
                    </button>
                </div>
            )}

            {empty && <p className="col-12 text-light text-start">No {title.toLowerCase()} found.</p>}
        </div>
    )
}

export default CategoryProducts
