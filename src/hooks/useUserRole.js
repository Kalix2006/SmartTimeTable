import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function useUserRole() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const fetchRole = async () => {
      if (auth.currentUser) {
        const docRef = doc(db, "Users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        }
      }
    };
    fetchRole();
  }, [auth.currentUser]);

  return role; // "admin" or "student"
}

