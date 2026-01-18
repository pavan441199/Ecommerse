export const registerFormControlls = [{
    name: "name",
    placeholder: "User Name",
    label: "Enter Your User Name ",
    type: "text",
    componentType: "input",
      
},
{
    name: "email",
    placeholder: "Email",
    label: "Enter Your Email",
    type: "email",
    componentType: "input",
},
{
    name: "password",
    placeholder: "Password",
    label: "Enter Your Password",
    type: "password",
    componentType: "input",
},

]


export const loginFormControlls = [
  
{
    name: "email",
    placeholder: "Email",
    label: "Enter Your Email",
    type: "email",
    componentType: "input",
},
{
    name: "password",
    placeholder: "Password",
    label: "Enter Your Password",
    type: "password",
    componentType: "input",
},

]



export const accountFormControls = [
  {
    name: "accountHolderName",
    label: "Account Holder Name",
    placeholder: "Enter account holder name",
    type: "text",
    componentType: "input",
  },
  {
    name: "bankName",
    label: "Bank Name",
    placeholder: "Enter bank name",
    type: "text",
    componentType: "input",
  },
  {
    name: "accountNumber",
    label: "Account Number",
    placeholder: "Enter account number",
    type: "text",
    componentType: "input",
  },
  {
    name: "confirmAccountNumber",
    label: "Confirm Account Number",
    placeholder: "Re-enter account number",
    type: "text",
    componentType: "input",
  },
  {
    name: "ifscCode",
    label: "IFSC Code",
    placeholder: "Enter IFSC code",
    type: "text",
    componentType: "input",
  },
  {
    name: "branchName",
    label: "Branch Name",
    placeholder: "Enter branch name",
    type: "text",
    componentType: "input",
  },
  {
    name: "accountType",
    label: "Account Type",
    componentType: "select",
    options: [
      { label: "Savings Account", value: "savings" },
      { label: "Current Account", value: "current" },
    ],
  },
  {
    name: "upiId",
    label: "UPI ID (Optional)",
    placeholder: "example@upi",
    type: "text",
    componentType: "input",
  },
  {
    name: "password",
    label: "Confirm with Password",
    placeholder: "Enter your password",
    type: "password",
    componentType: "input",
  },
];


export const addProductFormElements = [
  {
    name: "title",
    label: "Product Title",
    placeholder: "Enter product title",
    type: "text",
    componentType: "input",
  },
  {
    name: "brand",
    label: "Brand",
    placeholder: "Enter brand name",
    type: "text",
    componentType: "input",
  },
  {
    name: "description",
    label: "Product Description",
    placeholder: "Enter product description",
    componentType: "textarea",
  },
  {
    name: "category",
    label: "Category",
    placeholder: "Select category",
    componentType: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      {id:"accessories",label:"Accessories"},
      {id:"gadgets",label:"Gadgets"},
      {id:"footwear",label:"Footwear"},
    ],
  },
  {
    name: "price",
    label: "Price",
    placeholder: "Enter original price",
    type: "number",
    componentType: "input",
  },
  {
    name: "salePrice",
    label: "Sale Price",
    placeholder: "Enter sale price",
    type: "number",
    componentType: "input",
  },
  {
    name: "totalStock",
    label: "Total Stock",
    placeholder: "Enter total stock",
    type: "number",
    componentType: "input",
  },
];


export const shoppingViewHeaderMenuItems = [
  {
    id : "home",
    label: "Home",
    href: "/shop/home",
  },
  {
    id : "men",
    label: "Men",
    href: "/shop/listing",
  },
  {
    id   : "women",
    label: "Women",
    href: "/shop/listing",
  },
  {
    id : "kids",
    label: "Kids",
    href: "/shop/listing",
  },
  {
    id : "accessories",
    label: "Accessories",
    href: "/shop/listing",
  },
  {
    id : "gadgets",
    label: "Gadgets",
    href: "/shop/listing",
  },
  {
    id : "footwear",
    label: "Footwear",
    href: "/shop/listing",
  },
];


export const filterOptions = [
  {
    id: "category",
    label: "Category",
    type: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      {id:"accessories",label:"Accessories"},
      {id:"gadgets",label:"Gadgets"},
      {id:"footwear",label:"Footwear"},
    ],
  },
  {
    id: "brand",
    label: "Brand",
    type: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      {id:"accessories",label:"Accessories"},
      {id:"gadgets",label:"Gadgets"},
      {id:"footwear",label:"Footwear"},
    ],
  },
]


export const sortOptions = [
{
  id:"price-lowtohigh",
  label:"Price :Low to High",
},
{
  id:"price-hightolow",
  label:"Price :High to Low",
},
{
  id:"title-atoz",
  label:"Title :A to Z",
},
{
  id:"title-ztoa",
  label:"Title :Z to A",
}
]

