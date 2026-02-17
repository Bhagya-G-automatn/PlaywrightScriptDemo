import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { getPOSTAPIRequestBody } from '../../src/utils/APIHelper';
import tokenAPIRequest from '../../test-data/api_requests/Token_API_Request.json';
import patchAPIRequest from '../../test-data/api_requests/PATCH_API_Request.json';


//import Base URL from ENV file
test.use({
    baseURL: process.env.BASE_API_URL
});

test('Create DELETE API Request in Playwright & Typescript',{ tag: ['@PlaywrightWithJenkins'] }, async ({ request }) => {
    const fname = faker.person.firstName();
    const lname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 1000, max: 50000 });
    const additionalneeds = faker.food.dish();

    //Create POST API Request
    const postAPIRequest = await getPOSTAPIRequestBody(fname, lname, totalprice, true,
        additionalneeds, "2025-03-11", "2025-04-10");

    //POST API Response
    const postAPIResponse = await request.post(`/booking`, { data: postAPIRequest });

    //Print POST API Response in JSON format
    const jsonpostAPIResponse = await postAPIResponse.json();
    console.log('POST API Response in JSON format: ' + JSON.stringify(jsonpostAPIResponse, null, 2));

    //validate POST API Response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    //validate headers
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    //validate keys
    expect(jsonpostAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonpostAPIResponse.booking).toHaveProperty('lastname');
    expect(jsonpostAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonpostAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    //validate repsonse body
    expect(jsonpostAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonpostAPIResponse.booking.firstname).toBe(fname);
    expect(jsonpostAPIResponse.booking.lastname).toBe(lname);

    //Fetch booking id
    const bookingId = jsonpostAPIResponse.bookingid;
    console.log('Booking Id is: ' + bookingId);

    //Create GET API Request
    const getAPIResponse = await request.get(`/booking/${bookingId}`);

    //print GET API Response in JSON format
    const jsongetAPIResponse = await getAPIResponse.json();
    console.log('GET API Response in JSON format is: ' + JSON.stringify(jsongetAPIResponse, null, 2));

    //validate GET API Resposne
    expect(getAPIResponse.status()).toBe(200);
    expect(getAPIResponse.statusText()).toBe('OK');

    //Create Token API request
    const tokenAPIResponse = await request.post(`/auth`, { data: tokenAPIRequest });

    //Verify Token API response
    expect(tokenAPIResponse.status()).toBe(200);
    expect(tokenAPIResponse.statusText()).toBe('OK');

    //Token API response in JSON format
    const jsontokenAPIResponse = await tokenAPIResponse.json();
    console.log('Token API Response in JSON format is: ' + JSON.stringify(jsontokenAPIResponse, null, 2));

    //Token 
    const tokenid = jsontokenAPIResponse.token;
    console.log('Token: ' + tokenid);

    //Create PATCH request
    const patchAPIResponse = await request.patch(`/booking/${bookingId}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${tokenid}`
        },
        data: patchAPIRequest,
    });
    //verify PATCH API Response 
    expect(patchAPIResponse.status()).toBe(200);
    expect(patchAPIResponse.statusText()).toBe('OK');

    //PATCH API Response  in JSON format
    const jsonpatchAPIResponse =await patchAPIResponse.json();
    console.log('PATCH API Response in JSON format is: ' + JSON.stringify(jsonpatchAPIResponse, null, 2));


    //Create DELETE API Request
    const deleteAPIResponse = await request.delete(`/booking/${bookingId}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${tokenid}`
        }
    });
    //verify DELETE API Response 
    expect(deleteAPIResponse.status()).toBe(201);
    expect(deleteAPIResponse.statusText()).toBe('Created');
    console.log('Delete API response: ' + await deleteAPIResponse.body());
});




