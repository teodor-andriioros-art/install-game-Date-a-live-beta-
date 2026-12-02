import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB2z7T_rsudJFeT5Lx2-yp4ASeo5RbyIVQ',
  authDomain: 'lab-7-238f8.firebaseapp.com',
  projectId: 'lab-7-238f8',
  storageBucket: 'lab-7-238f8.firebasestorage.app',
  messagingSenderId: '1065146344449',
  appId: '1:1065146344449:web:c1a4b3bae370047fcf8c00',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);


//   apiKey: "AIzaSyB2z7T_rsudJFeT5Lx2-yp4ASeo5RbyIVQ",
//   authDomain: "lab-7-238f8.firebaseapp.com",
//   projectId: "lab-7-238f8",
//   storageBucket: "lab-7-238f8.firebasestorage.app",
//   messagingSenderId: "1065146344449",
//   appId: "1:1065146344449:web:c1a4b3bae370047fcf8c00"
