// Connection and activation are separate: OAuth alone does not authorize credit use.
export function stockServiceStatus(provider) {
  if (!provider.enabled) return { state: 'disabled', label: 'Disabled', reason: 'Turn on this service to search it.' };
  if (provider.approvalRequired) return { state: 'approval', label: 'App approval required', reason: 'This service is waiting for app approval.' };
  if (provider.signIn && !provider.signedIn) return { state: 'sign-in', label: 'Sign in needed', reason: 'Sign in to connect this service.' };
  if (provider.requiresKey && !provider.hasKey) return { state: 'key', label: 'API key needed', reason: 'Save your API key to connect this service.' };
  if (provider.costsCredits && !provider.costAccepted) return {
    state: 'activation', label: provider.signIn ? 'Signed in · activation needed' : 'Connected · activation needed',
    reason: `${provider.name} is connected. Enable stock tools to search with your account.`,
  };
  return { state: 'ready', label: 'Ready to search', reason: '' };
}
