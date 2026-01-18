import { db } from "../firebase";
import { collection, query, where, orderBy, onSnapshot, limit } from "firebase/firestore";

export interface Notification {
    id: string;
    recipientId: string;
    senderId: string;
    senderName?: string; // Hydrated later
    senderPhotoUrl?: string; // Hydrated later
    type: 'like' | 'follow' | 'comment';
    postId?: string; // Optional context
    read: boolean;
    createdAt: any; // Timestamp
}

export const listenToNotifications = (userId: string, callback: (notifs: Notification[]) => void) => {
    if (!userId) return () => { };

    const notifRef = collection(db, "notifications");
    // Query: notifications for ME, ordered by date desc
    const q = query(
        notifRef,
        where("recipientId", "==", userId),
        orderBy("createdAt", "desc"),
        limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
        const notifications: Notification[] = [];
        snapshot.forEach((doc) => {
            notifications.push({ id: doc.id, ...doc.data() } as Notification);
        });
        callback(notifications);
    }, (error) => {
        console.error("Error listening to notifications:", error);
    });

    return unsubscribe;
};
