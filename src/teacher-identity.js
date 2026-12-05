import { login, logout, getUser, handleAuthCallback, acceptInvite, updateUser, requestPasswordRecovery } from '@netlify/identity';

const auth = {
 inviteToken: null,
 recovery: false,
 async session() {
  const user = await getUser();
  if (!user) return { response: { status: 401, ok: false }, data: {} };
  if (!user.roles?.includes('teacher')) return { response: { status: 403, ok: false }, data: { error: 'This account does not have teacher access. Contact the site administrator.' } };
  return { response: { status: 200, ok: true }, data: { teacher: { id: user.id, name: user.email } } };
 },
 async signIn(email, password) { await login(email, password); },
 async signOut() { await logout(); },
 async requestRecovery(email) { await requestPasswordRecovery(email); },
 async accept(password) { const user = await acceptInvite(auth.inviteToken, password); auth.inviteToken = null; if (!user.email) throw new Error('Invitation accepted. Please sign in with your email and new password.'); await login(user.email, password); },
 async finishRecovery(password) { await updateUser({ password }); auth.recovery = false; }
};
auth.ready = handleAuthCallback().then(result => {
 if (result?.type === 'invite' && result.token) auth.inviteToken = result.token;
 if (result?.type === 'recovery') auth.recovery = true;
}).catch(error => { auth.callbackError = error.message || 'The invitation or recovery link could not be opened.'; });
window.teacherAuth = auth;
