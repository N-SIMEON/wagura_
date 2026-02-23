export const registerFormControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      { id: "accessories", label: "Accessories" },
      { id: "footwear", label: "Footwear" },
    ],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "select",
    options: [
      { id: "nike", label: "Nike" },
      { id: "adidas", label: "Adidas" },
      { id: "puma", label: "Puma" },
      { id: "levi", label: "Levi's" },
      { id: "zara", label: "Zara" },
      { id: "h&m", label: "H&M" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

export const shoppingViewHeaderMenuItems = (t) => [
  {
    id: "home",
    label: t("home"),
    path: "/shop/home",
  },
  {
    id: "products",
    label: t("products"),
    path: "/shop/listing",
  },
  {
    id: "men",
    label: t("men"),
    path: "/shop/listing",
  },
  {
    id: "women",
    label: t("women"),
    path: "/shop/listing",
  },
  {
    id: "kids",
    label: t("kids"),
    path: "/shop/listing",
  },
  {
    id: "footwear",
    label: t("footwear"),
    path: "/shop/listing",
  },
  {
    id: "accessories",
    label: t("accessories"),
    path: "/shop/listing",
  },
  {
    id: "search",
    label: t("search"),
    path: "/shop/search",
  },
];


export const categoryOptionsMap = (t) => ({
  men: t("men"),
  women: t("women"),
  kids: t("kids"),
  accessories: t("accessories"),
  footwear: t("footwear"),
});

export const brandOptionsMap = (t) => ({
  nike: t("nike"),
  adidas: t("adidas"),
  puma: t("puma"),
  levi: t("levi"),
  zara: t("zara"),
  "h&m": t("h&m"),
});

export const filterOptions = (t) =>( {
  category: [
    { id: "men", label: t("men") },
    { id: "women", label: t("women") },
    { id: "kids", label: t("kids") },
    { id: "accessories", label: t("accessories") },
    { id: "footwear", label: t("footwear") },
  ],
  // brand: [
  //   { id: "nike", label: "Nike" },
  //   { id: "adidas", label: "Adidas" },
  //   { id: "puma", label: "Puma" },
  //   { id: "levi", label: "Levi's" },
  //   { id: "zara", label: "Zara" },
  //   { id: "h&m", label: "H&M" },
  // ],
});

export const sortOptions = (t) => [
  { id: "price-lowtohigh", label: t("price_low_to_high") },
  { id: "price-hightolow", label: t("price_high_to_low") },
  { id: "title-atoz", label: t("title_a_to_z") },
  { id: "title-ztoa", label: t("title_z_to_a") },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Pincode",
    name: "pincode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your pincode",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Notes",
    name: "notes",
    componentType: "textarea",
    placeholder: "Enter any additional notes",
  },
];
