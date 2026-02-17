import { test, expect } from '@playwright/test';
import { getPOSTAPIRequestBody } from '../../src/utils/APIHelper';
import { faker } from '@faker-js/faker';
import tokenAPIRequest from '../../test-data/api_requests/Token_API_Request.json';
import putAPIRequest from '../../test-data/api_requests/PUT_API_Request.json';

//import base URL from .ENV file
test.use({
    baseURL: process.env.BASE_API_URL
});

test('Create PUT API request using Playwright & Typescript', async ({ request }) => {
    //create dynamic values of a request body
    const fname = faker.person.firstName();
    const lname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 1000, max: 50000 });
    const additionalneeds = faker.food.dish();

    //Create POST API Request
    const postAPIRequest = await getPOSTAPIRequestBody(fname, lname, totalprice,
        true, additionalneeds, "2025-01-03", "2025-01-09");

    //POST API Response
    const postAPIResponse = await request.post('/booking', { data: postAPIRequest });

    //print JSON POST API Response
    const jsonpostAPIResponse = await postAPIResponse.json();
    console.log('POST API Response in JSON format' + JSON.stringify(jsonpostAPIResponse, null, 2));

    //validate response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    //validate header
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    //validate response keys
    expect(jsonpostAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonpostAPIResponse.booking).toHaveProperty('lastname');
    expect(jsonpostAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonpostAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    //validate response body
    expect(jsonpostAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonpostAPIResponse.booking.firstname).toBe(fname);
    expect(jsonpostAPIResponse.booking.lastname).toBe(lname);

    //Fetach Booking ID
    const bookingID = jsonpostAPIResponse.bookingid;
    console.log('Booking ID is: ' + bookingID);

    //Create GET API request
    const getAPIResponse = await request.get(`/booking/${bookingID}`);

    //print GET API Response
    const jsongetAPIResponse = await getAPIResponse.json();
    console.log('GET API response in Json format is: ' + JSON.stringify(jsongetAPIResponse, null, 2));

    //validate GET API response 
    expect(getAPIResponse.status()).toBe(200);
    expect(getAPIResponse.statusText()).toBe('OK');

    //Generate Token request
    const tokenAPIResponse = await request.post(`/auth/`, { data: tokenAPIRequest });

    //verify response code and text
    expect(tokenAPIResponse.status()).toBe(200);
    expect(tokenAPIResponse.statusText()).toBe('OK');

    //print in JSON
    const jsontokenAPIResponse = await tokenAPIResponse.json();
    const token = jsontokenAPIResponse.token;
    console.log('Token is: ' + token);

    //Create PUT API Request
    const putAPIResponse = await request.put(`/booking/${bookingID}`, {
        headers: {
            "content-type": "application/json",
            "Cookie": `token=${token}`

        },
        data: putAPIRequest,
    });
    //print PUT API response in JSON format
    const putAPIResponseJSON = await putAPIResponse.json();
    console.log('PUT API Response in JSON: ' + JSON.stringify(putAPIResponseJSON, null, 2));

    //validate PUT API Response
    expect(putAPIResponse.status()).toBe(200);
    expect(putAPIResponse.statusText()).toBe('OK');
});