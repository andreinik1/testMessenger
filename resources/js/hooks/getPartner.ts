import { useAuth } from "@/context/AuthContext";
import { ChatType } from "@/types/chat";

export const usePartner = (currChat: ChatType) => {
    const { currentUser } = useAuth();

    return currChat.users.find(user => user.id !== currentUser?.id);
};
