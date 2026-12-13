const products = {
            product1: {
                img: "https://i.pinimg.com/1200x/dc/ac/1a/dcac1a7edd8026a7ca1d0b8a2f41f91d.jpg",
                name: "Safety Goggles",
                price: "₱100-220",
                desc: "Protective eyewear designed to shield the eyes from dust, liquid splashes, and other household cleaning hazards.",
                var: [
                    "Basic Clear | ₱100", "Anti-Fog | ₱180", "Splash Proof | ₱280", "Adjustable Fit | ₱220"
                ],
            },
            product2: {
                img: "https://i.pinimg.com/1200x/83/eb/0d/83eb0df584978286e310968c75725858.jpg",
                name: "Rubber Cleaning Gloves",
                price: "₱60-220",
                desc: "Protective gloves that help prevent direct hand contact with household cleaning products, dirt, and irritating substances.",
                var: [
                    "Standard Latex | ₱60", "Nitrile | ₱100", "Heavy-Duty Rubber | ₱220"
                ],
            },
            product3: {
                img: "https://i.pinimg.com/736x/0c/4a/cb/0c4acbe1ab2ac925ec17b6bb7cd6fb35.jpg",
                name: "Airtight Storage Container",
                price: "₱80-180",
                desc: "A sealed container designed to keep household supplies organized and protected from dust, moisture, and accidental spills.",
                var: [
                    "Small | ₱80", "Medium | ₱120", "Large | ₱180"
                ],
            },
            product4: {
                img: "https://i.pinimg.com/736x/a2/00/34/a20034b90518e788aff2480918609903.jpg",
                name: "Portable Gas Leak Detector",
                price: "₱450-950",
                desc: "A household safety device that detects potentially dangerous gas leaks and alerts users through an alarm.",
                var: [
                    "Portable Basic | ₱450", "Wall-Mounted | ₱950"
                ],
            },
            product5: {
                img: "https://i.pinimg.com/1200x/74/13/5e/74135e3f22ffcbcb0f097eb127279137.jpg",
                name: "Waterproof Apron",
                price: "₱80-180",
                desc: "A waterproof protective garment that helps prevent cleaning liquids and splashes from reaching clothing and skin.",
                var: [
                    "Basic PVC | ₱80", "Heavy-Duty | ₱180"
                ],
            },
            product6: {
                img: "https://i.pinimg.com/1200x/a0/e9/77/a0e977e2f8ada57b133dc686b1231972.jpg",
                name: "First Aid Kit",
                price: "₱120-650",
                desc: "A collection of basic medical supplies used to provide initial care for minor injuries and household emergencies.",
                var: [
                    "Mini Kit | ₱120", "Basic Kit | ₱250", "Family Kit | ₱450", "Portable Kit | ₱650"
                ],
            },
        };

function varName(text) {
    return text.split("|")[0].trim();
}

function varPrice(text) {
    return Number(text.split("|")[1].replace(/[^\d.]/g, ""));
}