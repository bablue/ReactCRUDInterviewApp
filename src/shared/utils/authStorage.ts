const AUTH_STORAGE_KEY = "accessflow_is_authenticated"

export function isAuthenticated():boolean{
 return localStorage.getItem(AUTH_STORAGE_KEY) === "true"
}

export function loginUser():void{
    localStorage.setItem(AUTH_STORAGE_KEY,"true")
}

export function logoutUser():void{
    localStorage.removeItem(AUTH_STORAGE_KEY)
}