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

const CategoryProducts = ({ categoryKey, title }) => {
    const navigate = useNavigate()
    const [fromApi, setFromApi] = useState([])
    const [loading, setLoading] = useState("")
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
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
    const shownProducts = combinedFiltered.slice(0, visibleCount)
    const showSeeMore = combinedFiltered.length > visibleCount

    const renderCard = (product) => (
        <div className="col-md-3 col-6 mb-4" key={product.product_id}>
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
                </div>
            </div>
        </div>
    )

    const empty = !loading && !error && combinedFiltered.length === 0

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
                />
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
