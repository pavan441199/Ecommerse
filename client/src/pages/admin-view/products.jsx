import CommonForm from '@/components/common/form';
import { addProductFormElements } from '@/config';
import ProductImageUpload from '@/components/admin-view/image-upload';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import React, { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addNewProduct, deleteProduct, getAllProducts, updateProduct } from '@/store/admin/product-slice';
import AdminProductTitle from '@/components/admin-view/product-title';

const initialFormData = {
  image: null,
  title: "",
  brand: "",
  description: "",
  category: "",
  price: "",
  salePrice: "",
  totalStock: "",
}

const AdminProducts = () => {

  const [openCreateProductModal, setOpenCreateProductModal] = useState(false);
  const [formData, setFormData] = useState(initialFormData)
  const [image, setImage] = useState(null)
  const [imageUrl, setImageUrl] = useState("")
  const [currentEdittedId, setCurrentEdittedId] = useState(null)


  const [loading, setLoading] = useState(false)
  const { products } = useSelector((state) => state.adminProduct)



  const dispatch = useDispatch()
  function onSubmit(event) {


    event.preventDefault();

    currentEdittedId !== null
      ? dispatch(
        updateProduct({
          id: currentEdittedId,
          formData: formData,
        })
      ).then((data) => {
        console.log(data, "edit");
        if (data?.payload?.success) {
          dispatch(getAllProducts());
          setFormData(initialFormData);
          setOpenCreateProductModal(false);
          setCurrentEdittedId(null);
        }
      })
      : dispatch(
        addNewProduct({
          ...formData,
          image: imageUrl,
        })
      ).then((data) => {
        if (data?.payload?.success) {
          dispatch(getAllProducts());
          setFormData(initialFormData);
          setImageUrl("");
          setOpenCreateProductModal(false);
        }
      });
  }

  function handleDeleteProduct(getCurrentDeletedId) {
    dispatch(deleteProduct(getCurrentDeletedId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(getAllProducts())
      }
    })
  }


  function isValidForm() {
   return Object.keys(formData).map((key) => formData[key] !== "").every((item) => item)
  }

  useEffect(() => {
    dispatch(getAllProducts())
  }, [dispatch])

  console.log(products, "productredux")

  return (


    <Fragment>
      <div className='flex w-full justify-end mb-5'>
        <Button onClick={() => setOpenCreateProductModal(true)}>Add Product</Button>
      </div>
      <div className='grid md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {
          products && products.length > 0 ?
            products.map(productItem => <AdminProductTitle handleDeleteProduct={handleDeleteProduct} setOpenCreateProductModal={setOpenCreateProductModal} setFormData={setFormData} key={productItem?._id} setCurrentEdittedId={setCurrentEdittedId} product={productItem} />) : null
        }
      </div>


      <Sheet open={openCreateProductModal} onOpenChange={() => { setOpenCreateProductModal(false); setCurrentEdittedId(null); setFormData(initialFormData) }} >
        <SheetContent side="right" className="overflow-auto">
          <SheetHeader>
            <SheetTitle>
              {
                currentEdittedId !== null ? "Edit Product" : "Add Product"
              }
            </SheetTitle>
            <SheetDescription>
              Fill out the form below to add a new product to the store
            </SheetDescription>
            <ProductImageUpload loading={loading} setLoading={setLoading} image={image} setImage={setImage} imageUrl={imageUrl} setImageUrl={setImageUrl} isEditedMood={currentEdittedId !== null} />
            <div className='py-6'>
              <CommonForm
                formControls={addProductFormElements}
                formData={formData}
                setFormData={setFormData}
                buttonText={currentEdittedId !== null ? "Edit Product" : "Add Product"}
                onSubmit={onSubmit}
                isButtonDisabled={loading}
                isButtonDisablingOnEdit={!isValidForm()}
              />
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </Fragment>
  )
}

export default AdminProducts;