import { db, storage } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { updateProfile } from "firebase/auth";

export const updateUserProfile = async (
    userId: string,
    data: { nombre?: string; bio?: string; photoFile?: File; coverFile?: File }
) => {
    if (!userId) return;

    const updates: any = {};

    // 1. Upload Avatar if present
    if (data.photoFile) {
        const storageRef = ref(storage, `profiles/${userId}/avatar_${Date.now()}`);
        await uploadBytes(storageRef, data.photoFile);
        const url = await getDownloadURL(storageRef);
        updates.fotoPerfilUrl = url;
        // Update Auth Profile too if possible
        if (auth.currentUser) {
            await updateProfile(auth.currentUser, { photoURL: url });
        }
    }

    // 2. Upload Cover if present
    if (data.coverFile) {
        const storageRef = ref(storage, `profiles/${userId}/cover_${Date.now()}`);
        await uploadBytes(storageRef, data.coverFile);
        const url = await getDownloadURL(storageRef);
        updates.fotoFondoUrl = url;
    }

    // 3. Update Text Fields
    if (data.nombre) updates.nombreUsuario = data.nombre; // Mapping 'nombre' input to 'nombreUsuario' or 'nombre'?
    // Let's assume we update 'nombre' and 'nombreUsuario' separately or just 'nombre' for display name.
    // The user probably wants to change their Display Name. 
    // Firestore schema has `nombre` and `nombreUsuario`.
    if (data.nombre) updates.nombre = data.nombre;
    if (data.bio) updates.descripcion = data.bio;

    // 4. Commit to Firestore
    if (Object.keys(updates).length > 0) {
        const userRef = doc(db, "usuarios", userId);
        await updateDoc(userRef, updates);
    }

    return updates;
};

// Helper for auth import
import { auth } from "../firebase";
