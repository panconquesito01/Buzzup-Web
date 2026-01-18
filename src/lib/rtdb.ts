import { rtdb } from "./firebase";
import { ref, get } from "firebase/database";

export interface UserStats {
    followers: number;
    following: number;
}

export const getUserStats = async (userId: string): Promise<UserStats> => {
    try {
        const followersRef = ref(rtdb, `seguidores/${userId}`);
        const followingRef = ref(rtdb, `following/${userId}`);

        const [followersSnap, followingSnap] = await Promise.all([
            get(followersRef),
            get(followingRef)
        ]);

        let followersCount = 0;
        if (followersSnap.exists()) {
            // Typically the structure is { USERID: true, USERID2: true }
            // So counting keys gives the number.
            followersCount = Object.keys(followersSnap.val()).length;
        }

        let followingCount = 0;
        if (followingSnap.exists()) {
            followingCount = Object.keys(followingSnap.val()).length;
        }

        return { followers: followersCount, following: followingCount };

    } catch (error) {
        console.error("Error fetching stats:", error);
        return { followers: 0, following: 0 };
    }
};
