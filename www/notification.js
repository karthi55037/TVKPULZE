// TVK Pulse - Firebase Cloud Messaging Push Notification Setup
async function setupNotifications(){
    // Check if Capacitor is available and the FirebaseMessaging plugin is registered
    if (typeof Capacitor === 'undefined') {
        console.log("Capacitor is not defined. We are likely in a web browser environment.");
        return;
    }

    const FirebaseMessaging = Capacitor.Plugins.FirebaseMessaging;
    if (!FirebaseMessaging) {
        console.log("FirebaseMessaging plugin is not registered on Capacitor.Plugins.");
        return;
    }

    try {
        const permission = await FirebaseMessaging.requestPermissions();

        if (permission.receive === "granted"){
            const token = await FirebaseMessaging.getToken();
            console.log(
                "TVKPULZE FCM TOKEN:",
                token.token
            );
        }
    } catch (e) {
        console.error("Failed to setup notifications:", e);
    }
}

// Wait for DOM to be fully loaded, and ensure Capacitor is initialized
window.addEventListener('DOMContentLoaded', () => {
    // If Capacitor is not fully loaded immediately, try after a short delay or device ready
    if (typeof Capacitor !== 'undefined') {
        setupNotifications();
    } else {
        document.addEventListener('deviceready', setupNotifications, false);
    }
});
