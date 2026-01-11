// Sample data for the CRUD app
const products = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        category: "Electronics",
        price: 1299.99,
        quantity: 5,
        date: "2024-01-15",
        imageUrl: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9315/media-gallery/notebook-xps-13-9315-gray-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=400&hei=400"
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        category: "Electronics",
        price: 999.99,
        quantity: 12,
        date: "2024-02-20",
        imageUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=512&hei=512&fmt=p-jpg&qlt=95&.v=1692845702708"
    },
    {
        id: 3,
        name: "Office Chair",
        category: "Furniture",
        price: 299.50,
        quantity: 8,
        date: "2024-01-10",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Office-chair-used.svg/1200px-Office-chair-used.svg.png"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 49.99,
        quantity: 25,
        date: "2024-03-05",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Wireless_mouse.svg/800px-Wireless_mouse.svg.png"
    },
    {
        id: 5,
        name: "Standing Desk",
        category: "Furniture",
        price: 599.00,
        quantity: 3,
        date: "2024-02-28",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Standing_desk.jpg/1280px-Standing_desk.jpg"
    },
    {
        id: 6,
        name: "Bluetooth Headphones",
        category: "Electronics",
        price: 199.99,
        quantity: 15,
        date: "2024-03-12",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Wireless_headphones-1.jpg/1280px-Wireless_headphones-1.jpg"
    },
    {
        id: 7,
        name: "Coffee Maker",
        category: "Appliances",
        price: 89.99,
        quantity: 7,
        date: "2024-01-25",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Moccamaster_KBT_741.jpg/800px-Moccamaster_KBT_741.jpg"
    },
    {
        id: 8,
        name: "Gaming Keyboard",
        category: "Electronics",
        price: 129.99,
        quantity: 10,
        date: "2024-02-15",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Razer_Blackwidow_Chroma_V2.png/1280px-Razer_Blackwidow_Chroma_V2.png"
    }
];

// Export for use in other files
window.productsData = products;