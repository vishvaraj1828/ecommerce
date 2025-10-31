import React from 'react'
import Hero from '../components/Hero/Hero'
import Popular from "../components/popular/Popular"
import Offers from '../components/offers/Offers'
import NewCollectios from '../components/NewCollections/NewCollectios'


const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollectios/>
   
    </div>
  )
}

export default Shop
