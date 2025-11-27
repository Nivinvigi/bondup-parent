import { auth } from "./config";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "firebase/auth";

export const registerParent = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginParent = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
