import "./FilterBar.css"

const categories=["All","starter","main","Sides","Desert"]
const diets=["All","Veg","Non-Veg"]

const FilterBar=({category,setCategory,diet,setDiet,search,setSearch,handleFilter})=>{

    return(
        <div className="filter-bar">
            <h2 className="filter-title">CATEGORY</h2>
            <div className="filter-options">
                {categories.map(cat=>(
                    <button
                        key={cat}
                        className={`filter-btn ${category===cat?"active":""}`}
                        onClick={()=>setCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <h2 className="filter-title">DIET</h2>
            <div className="filter-options">
                {diets.map(item=>(
                    <button
                        key={item}
                        className={`filter-btn ${diet===item?"active":""}`}
                        onClick={()=>setDiet(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="search-box">
                <input
                    className="search-input"
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />
                <button
                    className="search-btn" onClick={handleFilter}>
                    Search
                </button>
            </div>
        </div>
    )
}

export default FilterBar;