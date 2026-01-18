import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import axios from "axios";
import { Skeleton } from "../ui/skeleton";


function ProductImageUpload({ image, setImage, imageUrl, setImageUrl, loading, setLoading ,isEditedMood }) {
    const inputRef = useRef(null);

    function handleImageChange(event) {
        console.log(event.target.files[0]);
        const selectedImage = event.target.files?.[0];
        if (selectedImage)
            setImage(selectedImage);
    }

    function handleDragOver(event) {

        event.preventDefault();
    }
    function handleDrop(event) {
        event.preventDefault();
        const selectedImage = event.dataTransfer.files?.[0];
        if (selectedImage)
            setImage(selectedImage);
    }
    function handleRemoveImage() {
        setImage(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }


    }
    async function uploadToCloud() {
        setLoading(true)
        const data = new FormData()
        data.append("my_file", image)
        const response = await axios.post("http://localhost:3000/api/admin/product/upload-image", data)

        if (response.data.success) {
            console.log(response.data.data.url)
            setImageUrl(response.data.data.url)
            setLoading(false)
        }
    }

    useEffect(() => {
        if (image !== null) uploadToCloud()
    }, [image])
    return (
        <div className="w-full max-w-md mx-auto">
            <Label className="mb-2 text-lg font-semibold block mt-4">Upload Image</Label>
            <div onDragOver={handleDragOver} onDrop={handleDrop} className={`border border-dashed   rounded-lg p-4 ${isEditedMood ? "opacity-60":""}`}>
                <Input type="file" id="image-upload"  ref={inputRef}  onChange={handleImageChange} disabled={isEditedMood} />
                {
                    !image ? (<Label htmlFor="image-upload " className={`mt-2 cursor-pointer flex items-center gap-2 flex-col justify-center ${isEditedMood ? "cursor-not-allowed": ""}`}>
                        <UploadCloudIcon className="h-10 w-10 text-muted-foreground  mb-2 " />
                        <span className="text-muted-foreground">Upload Image</span>
                    </Label>) :(
                        loading ? <Skeleton className="h-16 w-16" /> :
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <FileIcon className="h-8 w-8 text-primary  mb-2 " />
                                </div>
                                <p className="text-sm font-medium">{image.name}</p>
                                <Button variant="ghost" size="icon " className=" text-muted-foreground hover:text-foreground" onClick={handleRemoveImage}>
                                    <XIcon className="w-4 h-4" />
                                    <span className="sr-only">Remove Image</span>
                                </Button>
                            </div>
                    )
                }
            </div>
        </div>
    )
}


export default ProductImageUpload;