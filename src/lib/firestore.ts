import { db } from "./firebase";
import { doc, setDoc, getDoc, collection, query, orderBy, getDocs, serverTimestamp } from "firebase/firestore";

// Firestore Data Models matching Android 'Usuario' class and Map
export interface UserProfile {
    userid: string;            // Android: userid
    nombre: string;            // Android: nombre
    apellido: string;          // Android: apellido
    correo: string;            // Android: correo
    descripcion?: string;      // Android: descripcion
    nombreUsuario?: string;    // Seen in user dump (lapeliroja68)
    fotoPerfilUrl?: string;    // Android: fotoPerfilUrl
    fotoPerfilCompletaUrl?: string; // Android: fotoPerfilCompletaUrl
    fotoFondoUrl?: string;     // Seen in user dump
    fotoPublicacionUrl?: string; // Android: fotoPublicacionUrl
    fechaNacimiento?: string;  // Android: fechaNacimiento
    telefono?: string;         // Android: telefono
    pais?: string;             // Seen in user dump
    emisorid?: string;         // Android: emisorid (chat related)
    receptorid?: string;       // Android: receptorid (chat related)
    guardarInformacion?: boolean; // Android: guardarInformacion
    createdAt?: any;
}

export interface Post {
    id: string;
    authorId: string;
    authorName: string;
    authorPhotoUrl?: string;
    imageUrl?: string;
    caption?: string;
    likes: number;
    createdAt: any;
}

// CONFIRMED from Android Source (Registro5Activity.java:149): "usuarios"
const COLLECTION_USERS = "usuarios";

// Create or Update User Profile
export const createUserProfile = async (user: UserProfile) => {
    try {
        await setDoc(doc(db, COLLECTION_USERS, user.userid), {
            ...user,
            // Ensure these defaults exist as in Android
            descripcion: user.descripcion || "",
            fotoPerfilUrl: user.fotoPerfilUrl || "",
            fotoPerfilCompletaUrl: user.fotoPerfilCompletaUrl || "",
            fotoPublicacionUrl: user.fotoPublicacionUrl || "",
            telefono: user.telefono || "",
            createdAt: serverTimestamp()
        });
        return { success: true };
    } catch (error: any) {
        console.error("Error creating profile:", error);
        return { success: false, error: error.message };
    }
};

// Get User Profile by ID (uid)
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
    try {
        const docRef = doc(db, COLLECTION_USERS, uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as UserProfile;
        }
        return null;
    } catch (error) {
        console.error("Error fetching profile", error);
        return null;
    }
}

// Fetch Posts
export const fetchPosts = async () => {
    try {
        // Android likely uses "posts" or "publicaciones"?
        // I haven't seen the specific file for posts yet, but "Posts" (Cap) or "posts" is standard.
        // Keeping "posts" for now as safe default until proven otherwise.
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const posts: Post[] = [];
        querySnapshot.forEach((doc) => {
            posts.push({ id: doc.id, ...doc.data() } as Post);
        });
        return posts;
    } catch (error) {
        console.error("Error fetching posts:", error);
        return [];
    }
};
