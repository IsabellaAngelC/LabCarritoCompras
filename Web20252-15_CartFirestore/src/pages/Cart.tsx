import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect } from "react";
import { getDocs, collection, deleteDoc, doc, query, where, writeBatch } from "firebase/firestore";
import { db } from "../services/firebaseConfig";
import type { Product } from "../types/productsType";
import { clearCart, setCart, removeFromCart, removeGroupFromCart } from "../redux/slices/productsSlice";

export const Cart = () => {
  const cartSlice = useSelector((state: RootState) => state.productsSlice.cart);
  const userID = "guest";
  const dispatch = useDispatch();

  useEffect(() => {
    const getCart = async () => {
      dispatch(clearCart());

      const querySnapshot = await getDocs(
        collection(db, "users", userID, "cart")
      );
      querySnapshot.forEach((cartDoc) => {
        dispatch(setCart({ ...(cartDoc.data() as Product), docId: cartDoc.id }));
      });
    };

    getCart();
  }, [dispatch]);

  type GroupedItem = { id: string; name: string; price: number; items: Product[]; quantity: number };
  const groupedCart: GroupedItem[] = Object.values(
    cartSlice.reduce((acc, item) => {
      const key = item.id;
      if (!acc[key]) {
        acc[key] = { id: item.id, name: item.name, price: item.price, items: [], quantity: 0 };
      }
      acc[key].items.push(item);
      acc[key].quantity += 1;
      return acc;
    }, {} as Record<string, GroupedItem>)
  );

  const handleRemoveOne = async (group: GroupedItem) => {
    const item = group.items[0];
    if (!item?.docId) return;
    await deleteDoc(doc(db, "users", userID, "cart", item.docId));
    dispatch(removeFromCart(item.docId));
  };

  const handleRemoveAll = async (productId: string) => {
    const q = query(collection(db, "users", userID, "cart"), where("id", "==", productId));
    const snapshot = await getDocs(q);
    const batch = writeBatch(db);
    snapshot.forEach((d) => {
      batch.delete(doc(db, "users", userID, "cart", d.id));
    });
    await batch.commit();
    dispatch(removeGroupFromCart(productId));
  };

  return (
    <>
      <h1>Tu carrito de compras</h1>
      {groupedCart.map((group) => (
        <div key={group.id}>
          <h3>{group.name} x{group.quantity}</h3>
          <h4>Precio unidad: {group.price}</h4>
          <h4>Total: {group.price * group.quantity}</h4>
          <button onClick={() => handleRemoveOne(group)}>Eliminar uno</button>
          <button onClick={() => handleRemoveAll(group.id)}>Eliminar todos</button>
        </div>
      ))}
    </>
  );
}
