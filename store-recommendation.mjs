export function recommendedStore({ userAgent = '', userAgentData, maxTouchPoints = 0 }) {
    if (/iPhone|iPad|iPod/i.test(userAgent) || (/Macintosh/i.test(userAgent) && maxTouchPoints > 1)) {
        return 'app-store';
    }
    if (/Huawei|HarmonyOS|HMSCore/i.test(userAgent)) {
        return 'appgallery';
    }
    if (userAgentData?.platform === 'Android' || /Android/i.test(userAgent)) {
        return 'google-play';
    }
    return null;
}

if (typeof document !== 'undefined') {
    const store = recommendedStore(navigator);
    const listing = store && document.querySelector(`a[data-store="${store}"]`);
    const prompt = document.querySelector('[data-recommended-store]');

    if (listing && prompt) {
        prompt.href = listing.href;
        prompt.textContent = listing.textContent;
        prompt.hidden = false;
    }
}
