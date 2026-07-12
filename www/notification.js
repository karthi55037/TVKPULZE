import { FirebaseMessaging } from '@capacitor-firebase/messaging';


async function setupNotifications(){

    const permission =
        await FirebaseMessaging.requestPermissions();


    if(permission.receive === "granted"){

        const token =
            await FirebaseMessaging.getToken();

        console.log(
            "TVKPULZE FCM TOKEN:",
            token.token
        );

    }


}


setupNotifications();