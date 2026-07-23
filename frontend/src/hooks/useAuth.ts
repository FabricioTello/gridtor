import { getAccessToken } from "../lib/storage";

export function useAuth() {

    function isAuthenticated(): boolean {

        return getAccessToken() !== null;

    }

    return {

        isAuthenticated,

    };

}