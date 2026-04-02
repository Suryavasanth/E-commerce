import iphone16 from "../assets/images/iphone16.jpg"
import hp from "../assets/images/hp.jpg"
import macbook from "../assets/images/macbook.jpg"
import samsung from "../assets/images/samsung.jpg"
import s22 from "../assets/images/s22.png"
import shirt from "../assets/images/shirt.jpg"
import wm from "../assets/images/wm.jpg"
import oneplus from "../assets/images/oneplus.jpg"
import google from "../assets/images/google.jpg"
import asus from "../assets/images/asus.jpg"
import dell from "../assets/images/dell.jpg"
import jeans from "../assets/images/jeans.jpg"
import party from "../assets/images/fashion.jpg"
import tv from "../assets/images/tv.jpg"
import soundbar from "../assets/images/soundbar.jpg"
import fridge from "../assets/images/fridge.jpg"
import air from "../assets/images/airconditioner.jpg"
import buds from "../assets/images/buds.jpg"
import water from "../assets/images/waterpurifier.jpg"
import headset from "../assets/images/headset.jpg"
import smart from "../assets/images/smartwatch.jpg"
import fit from "../assets/images/fit.jpg"
import camera from "../assets/images/camera.jpg"
import keyboard from "../assets/images/keyboard.jpg"
import bag from "../assets/images/travel-bag.jpg"

export const Users=[ { id: 1, name: "Arun", email: "arun@gmail.com", password: "arun123" },
            { id: 2, name: "surya", email: "surya@gmail.com", password: "surya123" }]

export const categories = [
 { id: 1, name: "Mobiles" },
 { id: 2, name: "Laptops" },
 { id: 3, name: "Fashion" },
 { id: 4, name: "Electronics" },
 { id: 5, name: "Home Appliances" },];

export const Data=[{    
        id: 101,
        title: "iPhone 14",
        brand: "Apple",
        image: iphone16,
        category: "Mobiles",
        price: 79999.00,
        rating: 4.7,
        stock: 12,
        description:
        "Latest generation iPhone with A15 Bionic chip and improved battery.",
        },
        {
        id: 102,
        title: "Samsung Galaxy S22",
        brand: "Samsung",
        image: s22,
        category: "Mobiles",
        price: 69999.00,
        rating: 4.5,
        stock: 20,
        description:
        "A flagship Samsung smartphone with pro-grade camera performance.",
        },
        {
        id: 103,
        title: "MacBook Air M2",
        brand: "Apple",
        image: macbook,
        category: "Laptops",
        price: 99999.00,
        rating: 4.8,
        stock: 8,
        description: "Lightweight laptop powered by Apple's latest M2 process.",
        },
        {
        id: 104,
        title: "HP Pavilion 15",
        brand: "HP",
        image: hp,
        category: "Laptops",
        price: 62000.00,
        rating: 4.3,
        stock: 14,
        description:
        "A reliable everyday laptop with strong performance and battery lif.",
        },
        {
        id: 105,
        title: "Men's Cotton Shirt",
        brand: "Roadster",
        image: shirt,
        category: "Fashion",
        price: 899.00,
        rating: 4.1,
        stock: 40,
        description: "Casual cotton shirt suitable for daily wear.",
        },
        {
        id: 106,
        title: "LED Smart TV 55-inch",
        brand: "Sony",
        image: samsung,
        category: "Electronics",
        price: 55999.00,
        rating: 4.6,
        stock: 5,
        description: "4K Ultra HD Smart LED TV with Dolby Vision.",
        },
        {
        id: 107,
        title: "Washing Machine",
        brand: "LG",
        image: wm,
        category: "Home Appliances",
        price: 25999.00,
        rating: 4.4,
        stock: 10,
        description: "Fully automatic washing machine with smart inverter tec.",
        },
        {
        id: 108,
        title: "OnePlus 12",
        brand: "OnePlus",
        image: oneplus,
        category: "Mobiles",
        price: 65999.00,
        rating: 4.6,
        stock: 16,
        description: "Flagship smartphone with Snapdragon 8 Gen chipset and super-fast display.",
        },
        {
        id: 109,
        title: "Google Pixel 8",
        brand: "Google",
        image: google,
        category: "Mobiles",
        price: 72999.00,
        rating: 4.7,
        stock: 9,
        description: "Advanced AI camera features with brilliant OLED display.",
        },
        {
        id: 110,
        title: "ASUS ROG Zephyrus G16",
        brand: "ASUS",
        image: asus,
        category: "Laptops",
        price: 124999.00,
        rating: 4.8,
        stock: 5,
        description: "High-performance gaming laptop with RTX graphics.",
        },
        {
        id: 111,
        title: "Dell Inspiron 5518",
        brand: "Dell",
        image: dell,
        category: "Laptops",
        price: 58999.00,
        rating: 4.4,
        stock: 11,
        description: "Powerful everyday laptop with 11th Gen Intel performance.",
        },
        {
        id: 112,
        title: "Men’s Slim Fit Jeans",
        brand: "Levi’s",
        image: jeans,
        category: "Fashion",
        price: 1999.00,
        rating: 4.3,
        stock: 50,
        description: "Comfortable denim jeans with premium stretch fit.",
        },
        {
        id: 113,
        title: "Women’s Party Wear Dress",
        brand: "Zara",
        image: party,
        category: "Fashion",
        price: 3499.00,
        rating: 4.5,
        stock: 30,
        description: "Trendy and stylish women's dress for special occasions.",
        },
        {
        id: 114,
        title: "Samsung 65-inch QLED TV",
        brand: "Samsung",
        image: tv,
        category: "Electronics",
        price: 89999.00,
        rating: 4.7,
        stock: 7,
        description: "Quantum Dot technology for vibrant picture quality.",
        },
        {
        id: 115,
        title: "Bluetooth Soundbar",
        brand: "Boat",
        image: soundbar,
        category: "Electronics",
        price: 6499.00,
        rating: 4.4,
        stock: 23,
        description: "Powerful bass and cinematic home theatre experience.",
        },
        {
        id: 116,
        title: "Refrigerator 340L",
        brand: "Whirlpool",
        image: fridge,
        category: "Home Appliances",
        price: 28999.00,
        rating: 4.3,
        stock: 12,
        description: "Energy efficient refrigerator with inverter technology.",
        },
        {
        id: 117,
        title: "Air Conditioner 1.5 Ton",
        brand: "Daikin",
        image: air,
        category: "Home Appliances",
        price: 42999.00,
        rating: 4.5,
        stock: 8,
        description: "High-performance AC with low noise and fast cooling.",
        },
        {
        id: 118,
        title: "Wireless Earbuds",
        brand: "Apple",
        image: buds,
        category: "Audio",
        price: 14999.00,
        rating: 4.7,
        stock: 25,
        description: "Immersive sound with noise cancellation.",
        },
        {
        id: 119,
        title: "Wireless Headphones",
        brand: "Sony",
        image: headset,
        category: "Audio",
        price: 19999.00,
        rating: 4.8,
        stock: 14,
        description: "Top-tier ANC headphones with crystal clear audio.",
        },
        {
        id: 120,
        title: "Smartwatch Series 9",
        brand: "Apple",
        image: smart,
        category: "Smart Devices",
        price: 45999.00,
        rating: 4.6,
        stock: 15,
        description: "Track health, workouts & daily activities with advanced sensors.",
        },
        {
        id: 121,
        title: "Fitness Band 8",
        brand: "Xiaomi",
        image: fit,
        category: "Smart Devices",
        price: 2499.00,
        rating: 4.2,
        stock: 40,
        description: "Lightweight fitness band with AMOLED display.",
        },
        {
        id: 122,
        title: "DSLR Camera",
        brand: "Canon",
        image: camera,
        category: "Electronics",
        price: 53999.00,
        rating: 4.6,
        stock: 10,
        description: "Professional DSLR with high-quality lens precision.",
        },
        {
        id: 123,
        title: "Gaming Keyboard RGB",
        brand: "Redgear",
        image: keyboard,
        category: "Electronics",
        price: 2499.00,
        rating: 4.4,
        stock: 33,
        description: "Mechanical keyboard with multi-color lighting.",
        },
        {
        id: 124,
        title: "Water Purifier",
        brand: "Kent",
        image: water,
        category: "Home Appliances",
        price: 15999.00,
        rating: 4.5,
        stock: 18,
        description: "Advanced RO + UV filtration for safe drinking water.",
        },
        {
        id: 125,
        title: "Travel Backpack 45L",
        brand: "Wildcraft",
        image: bag,
        category: "Accessories",
        price: 1999.00,
        rating: 4.3,
        stock: 28,
        description: "Durable backpack suitable for travel and daily use.",
        },
        ];



