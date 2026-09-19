import React from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CategoryBar from "../components/CategoryBar";
import NewsGrid from "../components/NewsGrid";
import Hero from "./Hero";
export default function Test(){
    return(
        <>
            <Navbar />
            <SearchBar />
            <CategoryBar />
            <NewsGrid />
        </>
    )
}