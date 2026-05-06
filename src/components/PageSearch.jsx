import React, { useState } from "react"

const PageSearch = ({ value, onChange, placeholder = "Search..." }) => {
    const [internal, setInternal] = useState("")
    const controlled = typeof value === "string" && typeof onChange === "function"
    const current = controlled ? value : internal

    const handleChange = (e) => {
        const next = e.target.value
        if (controlled) {
            onChange(e)
        } else {
            setInternal(next)
        }
    }

    return (
        <div className="page-search-wrap">
            <input
                type="search"
                className="page-search-input"
                placeholder={placeholder}
                value={current}
                onChange={handleChange}
                aria-label="Search"
            />
        </div>
    )
}

export default PageSearch
