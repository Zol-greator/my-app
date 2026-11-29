"use client";
import { useState } from "react";
export default function PizzaBuilder() {
  const [size, setSize] = useState("M");
  const [hasCheese, setHasCheese] = useState(false);
  const [hasMushroom, setHasMushroom] = useState(false);
  const [hasPepper, setHasPepper] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const sizeData = {
    S: { label: "Жижиг", price: 15000 },
    M: { label: "Дунд", price: 20000 },
    L: { label: "Том", price: 25000 },
  };
  const singlePizzaPrice =
    sizeData[size].price +
    (hasCheese ? 3000 : 0) +
    (hasMushroom ? 2000 : 0) +
    (hasPepper ? 1000 : 0);
  const totalPrice = singlePizzaPrice * quantity;
  const noToppings = !hasCheese && !hasMushroom && !hasPepper;
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md border border-gray-100 space-y-6 text-gray-800">
      <h1 className="text-xl font-bold flex items-center gap-2">
        🍕 Пицца угсрах
      </h1>
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Хэмжээ</p>
        <div className="grid grid-cols-3 gap-3">
          {["S", "M", "L"].map((itemKey) => (
            <button
              key={itemKey}
              onClick={() => setSize(itemKey)}
              className={`py-3 px-2 rounded-xl border text-center transition ${
                size === itemKey
                  ? "bg-orange-500 text-white border-orange-500 font-semibold"
                  : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="text-sm font-bold">{sizeData[itemKey].label}</div>
              <div
                className={`text-xs mt-0.5 ${
                  size === itemKey ? "text-orange-100" : "text-gray-500"
                }`}
              >
                {sizeData[itemKey].price}₮
              </div>
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Нэмэлт</p>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setHasCheese(!hasCheese)}
            className={`py-3 px-2 rounded-xl border text-center transition ${
              hasCheese
                ? "bg-green-600 text-white border-green-600 font-semibold"
                : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="text-sm font-medium">🧀 Бяслаг</div>
            <div
              className={`text-xs mt-0.5 ${
                hasCheese ? "text-green-100" : "text-gray-500"
              }`}
            >
              +3000₮
            </div>
          </button>
          <button
            onClick={() => setHasMushroom(!hasMushroom)}
            className={`py-3 px-2 rounded-xl border text-center transition ${
              hasMushroom
                ? "bg-green-600 text-white border-green-600 font-semibold"
                : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="text-sm font-medium">🍄 Мөөг</div>
            <div
              className={`text-xs mt-0.5 ${
                hasMushroom ? "text-green-100" : "text-gray-500"
              }`}
            >
              +2000₮
            </div>
          </button>
          <button
            onClick={() => setHasPepper(!hasPepper)}
            className={`py-3 px-2 rounded-xl border text-center transition ${
              hasPepper
                ? "bg-green-600 text-white border-green-600 font-semibold"
                : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="text-sm font-medium">🌶️ Чинжүү</div>
            <div
              className={`text-xs mt-0.5 ${
                hasPepper ? "text-green-100" : "text-gray-500"
              }`}
            >
              +1000₮
            </div>
          </button>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Тоо ширхэг</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantity(quantity - 1)}
            disabled={quantity <= 1}
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white bg-slate-900 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            −
          </button>
          <span className="text-lg font-bold w-4 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            disabled={quantity >= 5}
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white bg-slate-900 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            +
          </button>
        </div>
      </div>
      <div className="bg-orange-50/80 p-4 rounded-xl space-y-1">
        <div className="font-semibold text-gray-800 text-sm">
          {sizeData[size].label} пицца · {noToppings && "нэмэлтгүй"}
          {hasCheese && "🧀 "}
          {hasMushroom && "🍄 "}
          {hasPepper && "🌶️"}
        </div>
        <div className="text-xs text-gray-500">
          Нэг пицца: {singlePizzaPrice}₮
        </div>
        <div className="text-xl font-extrabold text-gray-900 pt-1">
          Нийт: {totalPrice}₮
        </div>
      </div>
    </div>
  );
}
