

import React from 'react'
import { Card, CardContent, CardFooter } from '../ui/card';
import { Button } from '../ui/button';

function AdminProductTitle({ product ,setOpenCreateProductModal,setCurrentEdittedId,setFormData,handleDeleteProduct}) {
    return (
        <Card className="w-full mx-auto max-w-sm">
            <div>
                <div className='relative'>
                    <img src={product?.image} alt={product?.title} className='h-[300px] w-full object-cover rounded-t-lg' />
                </div>
                <CardContent >
                    <h2 className='text-xl font-bold mb-2 mt-2'>{product?.title}</h2>
                    <div className='flex justify-between items-center mb-2'>
                        <span className={`${product?.salePrice > 0 ? "line-through" : ""} text-lg font-semibold text-primary`}>${product?.price}</span>
                        {
                            product?.salePrice > 0 ? (
                                <span className='text-lg font-bold'>${product?.salePrice}</span>
                            ) : null
                        }
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <Button onClick={() =>{ setCurrentEdittedId(product?._id); setOpenCreateProductModal(true); setFormData(product)}} >Edit</Button>
                    <Button onClick={() => handleDeleteProduct(product?._id)}>Delete</Button>
                </CardFooter>
            </div>
        </Card>
    )
}


export default AdminProductTitle;
