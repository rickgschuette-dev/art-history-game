// Invited Identity users are teachers. Keep registration invite-only in Netlify.
export default {
 userSignup(event) {
  return { user: { ...event.user, appMetadata: { ...event.user.appMetadata, roles: ['teacher'] } } };
 }
};
