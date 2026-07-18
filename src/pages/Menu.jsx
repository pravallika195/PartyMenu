import { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import { menuData, filterMenuItems } from '../data/menuData';
import "./Menu.css";

const Menu = () => {
    const [category, setCategory] = useState("All");
    const [diet, setDiet] = useState("All");
    const [search, setSearch] = useState("");
    const [searchText, setSearchText] = useState("");
    const [filtered, setFiltered] = useState(menuData);

    useEffect(() => {
        const filteredItems = filterMenuItems(category, diet, searchText);
        setFiltered(filteredItems);
    }, [category, diet, searchText]);

    const handleFilter = () => {
        setSearchText(search);
    }

    return (
        <>
    <div className="menu-page">
        <Header/>

        <FilterBar
            category={category}
            setCategory={setCategory}
            diet={diet}
            setDiet={setDiet}
            search={search}
            setSearch={setSearch}
            handleFilter={handleFilter}
        />

        <div className="menu-content">
            <p className="items-count">{filtered.length} items found</p>

            <div className="food-grid">
                {filtered.length>0 ?(
                    filtered.map(item=>(
                        <FoodCard key={item.id} item={item}/>
                    ))
                ):(
                    <p className="empty-text">No dishes found. Try different filters.</p>
                )}
            </div>
        </div>
    </div>
</>
    )
}

export default Menu;
