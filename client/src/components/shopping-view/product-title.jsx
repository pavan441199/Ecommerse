import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function ShoppingProductTitle({ product, handleProductDetails }) {
    return (
        <Card className="w-full mx-auto max-w-sm">
            <div onClick={() => handleProductDetails(product?._id)}>
                <div className="relative">
                    <img src={product?.image} alt={product?.title} className="h-[350px] w-full object-cover rounded-t-lg" />
                    {
                        product?.salePrice > 0 ? (
                            <Badge className="absolute top-2 left-2 bg-red-500 text-white hover:bg-red-600">Sale</Badge>
                        ) : null
                    }
                </div>
                <CardContent>
                    <h2 className="text-lg font-bold mb-2">{product?.title}</h2>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-muted-foreground text-sm uppercase">{product?.category}</span>
                        <span className="text-primary font-bold text-sm uppercase">{product?.brand}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                        <span className={`${product?.salePrice > 0 ? "line-through" : ""} text-lg font-semibold text-primary`}>${product?.price}</span>
                        {
                            product?.salePrice > 0 ? (
                                <span className="text-lg font-semibold text-primary">${product?.salePrice}</span>
                            ) : null
                        }
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Add to Cart</Button>
                </CardFooter>

            </div>

        </Card>
    )
}

export default ShoppingProductTitle;