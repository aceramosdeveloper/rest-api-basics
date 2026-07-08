require('dotenv').config();


const Platform = {
    v1: {},
    v2: {
        login: async (encodedCredentials) => {
            const response = await fetch(`${process.env.PLATFORM_BASE_URL}/rest/api2/login`, {
                method: "POST",
                headers: {
                    'Authorization': `Basic ${encodedCredentials}`,
                    'Accept': 'application/json'
                }
            });

 
            let data = await response.json();
            data = data.results[0];

            return data;
        },
        getRecords: async (object, view, jwt) => {
            const response = await fetch(`${process.env.PLATFORM_BASE_URL}/prod1/api2/data/${object}?&viewIntegrationName=${view}&count=99`, {
                method: "GET",
                headers: {
                    'JWT': jwt,
                    'Accept': 'application/json'
                }
            });

            let data = await response.json();
            data = data.results;

            return data;
        },
        customMethods: async (endpoint, method, jwt, params, body) => {
            console.log("params", params);
            console.log("body", body);

            const url = new URL(`${process.env.PLATFORM_BASE_URL}/prod1/api2/custom/${endpoint}`);
            url.search = new URLSearchParams(params).toString();

            var options = {
                method: method,
                headers: {
                    'JWT': jwt,
                    'Accept': 'application/json'
                },
            }

            if(method !== "GET") {
                options.body = JSON.stringify(body);
            }

            console.log("options", options)

            const response = await fetch(url, options);

            let data = await response.json();
            data = data.results;

            return data;
        }
    },
}


module.exports = Platform