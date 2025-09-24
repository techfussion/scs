export function getCurrentUser() {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
}
  
export function requireAuth(role?: 'student' | 'admin') {
    const user = getCurrentUser();
    if (!user || (role && user.role !== role)) {
        return { redirect: { destination: '/login' } };
    }
    return { props: { user } };
}

export function handleLogout() {
    localStorage.removeItem("currentUser");
};