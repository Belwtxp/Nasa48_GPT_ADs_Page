// เปลี่ยนเป็นเบอร์เฉพาะแคมเปญและเปิด phoneReady ก่อนเผยแพร่โฆษณา
export const CHATGPT_ADS = {
  path: "/chatgpt/",
  campaign: "chatgpt_services",
  phone: "0873685800",
  phoneDisplay: "087-368-5800",
  phoneReady: true
};

export function campaignEvent(action, placement) {
  return {
    event: `chatgpt_ads_${action}`,
    campaign_id: CHATGPT_ADS.campaign,
    landing_page: CHATGPT_ADS.path,
    ...(placement ? { placement } : {})
  };
}

export function campaignPhoneHref() {
  return CHATGPT_ADS.phoneReady && /^0\d{8,9}$/.test(CHATGPT_ADS.phone) && CHATGPT_ADS.phone !== "0123456789"
    ? `tel:${CHATGPT_ADS.phone}` : null;
}

export function campaignScrollProgress(distance, viewportHeight) {
  return Math.max(0, Math.min(1, distance / Math.max(1, viewportHeight)));
}

export function campaignScrollEase(progress) {
  const t = campaignScrollProgress(progress, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}
