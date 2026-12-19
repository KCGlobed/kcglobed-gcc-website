// Which profile page a logged-in user sees. There is one login for everyone;
// the login API returns `user_role`, and that decides the profile UI:
// students get /myaccount, every other role gets /partner-profile.

// Temporary: while the consultant profile UI is being checked, every logged-in
// user (students too) sees /partner-profile. Set back to false to route by role.
export const PREVIEW_PARTNER_PROFILE = true

export const isPartnerRole = (role?: string | null): boolean => {
    if (PREVIEW_PARTNER_PROFILE) return true
    const r = (role || '').toLowerCase()
    return r !== '' && r !== 'student'
}
