import React from 'react'

const SingleProductPage =async ({params, searchParams}) => {
    const {productId} =await params
    console.log(await searchParams)
    const {searchKey, gender} =await searchParams
    console.log(productId)
  return (
    <div>
      <h1>Single query :{productId} & search key is : {searchKey} and gender is : {gender}</h1>
    </div>
  )
}

export default SingleProductPage
