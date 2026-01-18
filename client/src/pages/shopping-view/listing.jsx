import React, { use, useEffect, useState } from 'react'
import ProductFilters from '@/components/shopping-view/filters';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ArrowUpDownIcon } from 'lucide-react';
import { sortOptions } from '@/config';
import { useDispatch, useSelector } from 'react-redux';
import { getFilteredProducts, getProductDetails, setProductDetails } from '@/store/shop/product-slice';
import ShoppingProductTitle from '@/components/shopping-view/product-title';
import { createSearchParams, useSearchParams } from 'react-router-dom';
import ProductDetails from '@/components/shopping-view/product-details';

const ShoppingListing = () => {

  const dispatch = useDispatch();
  const [sortOption, setSortOption] = useState(null);
  const [filters, setFilters] = useState({});
  const { products, productDetails } = useSelector((state) => state.shopProduct);
  const [searchParams, setSearchParams] = useSearchParams()
  const [openDetails, setOpenDetails] = useState(false);


  // console.log(products);
  useEffect(() => {
    if (filters !== null && sortOption !== null)
      dispatch(getFilteredProducts({ filterParams: filters, sortParams: sortOption }));
  }, [dispatch, filters, sortOption]);

  console.log("filters", filters);

  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const createQueryString = createSearchParamsHelper(filters);
      setSearchParams(new URLSearchParams(createQueryString));
    }
  }, [filters]);

  useEffect(() => {
    setSortOption("price-lowtohigh");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, [])

  useEffect(() => {
    if (productDetails !== null) {
      setOpenDetails(true);
    }
  }, [productDetails])

  function handleSortChange(value) {
    setSortOption(value);
    // dispatch(getFilteredProducts({ sort: value }));
  }

  function createSearchParamsHelper(filters) {
    const queryParam = [];

    for (const [key, value] of Object.entries(filters)) {
      if (Array.isArray(value) && value.length > 0) {
        const paramValue = value.join(",");
        queryParam.push(`${key}=${encodeURIComponent(paramValue)}`)
      }

    }
    return queryParam.join("&");
  }

  function handleProductDetails(id) {
    dispatch(getProductDetails(id));
  }

  function handleDialogClose() {
    setOpenDetails(false);
    dispatch(setProductDetails(null));
  }

  function handleFilterChange(getSectionId, getCurrentOption) {
    console.log(getSectionId, getCurrentOption);

    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      cpyFilters = { ...cpyFilters, [getSectionId]: [getCurrentOption] };
    }
    else {
      const indexofCurrentOption = cpyFilters[getSectionId].indexOf(getCurrentOption);
      if (indexofCurrentOption === -1) {
        cpyFilters[getSectionId].push(getCurrentOption);
      }
      else {
        cpyFilters[getSectionId].splice(indexofCurrentOption, 1);
      }
    }
    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }


  return (
    <div className='grid grid-cols-1 md:grid-cols-[300px_1fr] overflow-y-auto lg:w-full gap-6 h-[calc(100vh-64px)] md:p-6 p-4'>
      <ProductFilters filters={filters} setFilters={setFilters} handleFilterChange={handleFilterChange} />
      <div className='bg-background  rounded-lg w-full h-full shadow-sm'>
        <div className='p-4 border-b  flex items-center justify-between'>
          <h2 className='text-lg font-extrabold'>Products</h2>
          <div className='flex items-center gap-2'>
            <span className='text-muted-foreground '>{products?.length} Products</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className='flex items-center gap-2'>
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>Sort By</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuRadioGroup value={sortOption} onValueChange={handleSortChange}>
                  {sortOptions.map((option) => (
                    <DropdownMenuRadioItem key={option.id} value={option.id}>
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 p-4 md:grid-cols-3 gap-4'>
          {
            products && products.length > 0 ?
              products.map(productItem => <ShoppingProductTitle key={productItem._id} handleProductDetails={handleProductDetails} product={productItem} />) : null
          }
        </div>

      </div>

      <ProductDetails open={openDetails} setOpen={handleDialogClose} productDetails={productDetails} />
    </div>
  )
}

export default ShoppingListing;