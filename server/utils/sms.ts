// Sends an SMS through BhashSMS (bhashsms.com).
// Settings come from runtimeConfig (nuxt.config.ts), set by these env variables:
//   NUXT_SMS_USER       BhashSMS username
//   NUXT_SMS_PASS       BhashSMS password
//   NUXT_SMS_SENDER_ID  approved sender ID, e.g. GCCKCG
//   NUXT_SMS_PRIORITY   ndnd (transactional, default) or dnd (promotional)
//   NUXT_SMS_TYPE       normal (default), flash or unicode
// BhashSMS answers only over plain http, not https.
const BHASH_SMS_URL = 'http://bhashsms.com/api/sendmsg.php';

export const sendSms = async (mobile: string, message: string) => {
    const config = useRuntimeConfig();

    if (!config.smsUser || !config.smsPass || !config.smsSenderId) {
        console.error('[SMS] Configuration missing: smsUser, smsPass or smsSenderId is not set');
        return { success: false, error: 'SMS configuration missing' };
    }

    // BhashSMS wants the 10-digit number without the 91 country code
    const phone = mobile.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

    const params = new URLSearchParams({
        user: config.smsUser,
        pass: config.smsPass,
        sender: config.smsSenderId,
        phone,
        text: message,
        priority: config.smsPriority || 'ndnd',
        stype: config.smsType || 'normal',
    });
    const url = `${BHASH_SMS_URL}?${params.toString()}`;

    try {
        const response = String(await $fetch(url, { responseType: 'text' })).trim();

        // On success BhashSMS returns the message ID, e.g. "S.45657"; anything else is an error text
        if (/^S\.\d+/.test(response)) {
            console.log('[SMS] Sent to', phone.slice(0, 2) + '******' + phone.slice(-2), 'message ID', response);
            return { success: true, messageId: response };
        }
        console.warn('[SMS] Gateway returned failure:', response);
        return { success: false, response };
    } catch (error: any) {
        console.error('[SMS] Fetch Error:', error?.message || error);
        return { success: false, error };
    }
};
