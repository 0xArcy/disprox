import { loadEnvFile } from 'node:process';
import { Agent } from 'undici';

loadEnvFile();


const url = 'https://<ip-address>:8006/api2/json/nodes/<nodename>/status'
try {

    const response = await fetch(url, {
    method: "GET",
    headers: {
        Authorization: `PVEAPIToken=${process.env.TOKEN_ID}=${process.env.TOKEN_SECRET}`
    },
    dispatcher: new Agent({ // conection manager that we will use for this !!!function
        connect: { // options that we need to set so that it does not reject unrecognized certificate
            rejectUnauthorized: false // the option for not rejecting the cert.
        }
     })

    });

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);

} catch(error) {
    console.log(error)
}


