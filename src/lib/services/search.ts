import { rtdb } from "../firebase";
import { ref, query, orderByChild, startAt, endAt, get, limitToFirst } from "firebase/database";

export interface UserResult {
    uid: string;
    nombreUsuario: string;
    nombre: string;
    apellido: string;
    fotoPerfilUrl: string;
}

export async function searchUsers(searchTerm: string): Promise<UserResult[]> {
    if (!searchTerm || searchTerm.length < 2) return [];

    try {
        const usersRef = ref(rtdb, 'usuarios');

        // RTDB Query: Order by 'nombreUsuario'
        // Note: RTDB needs ".indexOn": ["nombreUsuario"] in rules for performance, 
        // but works without it for small datasets (client-side warning).

        const q = query(
            usersRef,
            orderByChild('nombreUsuario'),
            startAt(searchTerm),
            endAt(searchTerm + "\uf8ff"),
            limitToFirst(20)
        );

        const snapshot = await get(q);
        const results: UserResult[] = [];

        if (snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
                const data = childSnapshot.val();
                results.push({
                    uid: childSnapshot.key as string,
                    nombreUsuario: data.nombreUsuario || "",
                    nombre: data.nombre || "",
                    apellido: data.apellido || "",
                    fotoPerfilUrl: data.fotoPerfilUrl || ""
                });
            });
        }

        return results;
    } catch (error) {
        console.error("Error searching users in RTDB:", error);
        return [];
    }
}
