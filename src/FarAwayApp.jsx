//import { useState } from "react";

import { useEffect, useState } from "react";
import HeaderSection from "./HeaderSection";
import InputSection from "./InputSection";
import ItemSection from "./ItemSection";
import ResultSection from "./ResultSection";
import "./App.css";

function FarAwayApp() {
  const [itemList, setItemList] = useState(() => {
    try {
      const saved = localStorage.getItem("items");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to parse items from local storage", error);
    }
  });

  useEffect(
    () => localStorage.setItem("items", JSON.stringify(itemList)),
    [itemList],
  );

  function handleAddItem(newTitle, quantity) {
    if (newTitle.trim() !== "") {
      setItemList((items) => [
        ...items,
        {
          id: crypto.randomUUID(),
          quantity: quantity,
          title: newTitle,
          packed: false,
          createdDate: Date.now(),
        },
      ]);
    }
  }

  function handlePackItem(id) {
    setItemList((items) =>
      items.map((i) => (i.id === id ? { ...i, packed: !i.packed } : i)),
    );
  }

  function handleDeleteItem(id) {
    setItemList((items) => items.filter((i) => i.id !== id));
  }

  function handleClearList() {
    setItemList([]);
  }

  // function handleSort(sortBy) {
  //   let copy = [...itemList];

  //   switch (sortBy) {
  //     case "Input Order":
  //       copy.sort((a, b) => a.createdDate - b.createdDate);
  //       break;

  //     case "Description":
  //       copy.sort((a, b) => a.title.localeCompare(b.title));
  //       break;

  //     case "Packed Status":
  //       copy.sort((a, b) => b.packed - a.packed);
  //       break;

  //     default:
  //       copy;
  //   }

  //   setItemList(copy);
  // }

  return (
    <div className="App">
      <HeaderSection />
      <InputSection onAdd={handleAddItem} />

      <ItemSection
        itemList={itemList}
        onPack={handlePackItem}
        onDelete={handleDeleteItem}
        onClear={handleClearList}
      />

      <ResultSection itemList={itemList} />
    </div>
  );
}

export default FarAwayApp;
