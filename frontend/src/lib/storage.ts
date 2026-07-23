const ACCESS_TOKEN = "gridtor_access_token";

const REFRESH_TOKEN = "gridtor_refresh_token";

export function saveTokens(access: string, refresh: string) {

    localStorage.setItem(ACCESS_TOKEN, access);

    localStorage.setItem(REFRESH_TOKEN, refresh);

}

export function getAccessToken() {

    return localStorage.getItem(ACCESS_TOKEN);

}

export function getRefreshToken() {

    return localStorage.getItem(REFRESH_TOKEN);

}

export function removeTokens() {

    localStorage.removeItem(ACCESS_TOKEN);

    localStorage.removeItem(REFRESH_TOKEN);

}